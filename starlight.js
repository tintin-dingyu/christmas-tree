(()=>{var nh=0,cl=1,sh=2;var dc=1,rh=2,Ai=3,Di=0,Be=1,Ce=2,Bi=0,Cn=1,De=2,hl=3,ul=4,oh=5,Hi=100,ah=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,fo=204,po=205,Ah=206,mh=207,gh=208,Mh=209,xh=210,yh=211,Eh=212,Sh=213,vh=214,Ao=0,mo=1,go=2,bn=3,Mo=4,xo=5,yo=6,Eo=7,fc=0,wh=1,Ch=2,ai=0,Ih=1,Th=2,Rh=3,bh=4,Bh=5,Dh=6,Uh=7;var pc=300,Bn=301,Dn=302,So=303,vo=304,pr=306,wo=1e3,ri=1001,Co=1002,ke=1003,Vh=1004;var Ss=1005;var Ee=1006,Gr=1007;var oi=1008;var je=1009,Ac=1010,mc=1011,os=1012,Ra=1013,Ji=1014,Xe=1015,en=1016,ba=1017,Ba=1018,Un=1020,gc=35902,Mc=1021,xc=1022,_e=1023,yc=1024,Ec=1025,In=1026,Vn=1027,Sc=1028,Da=1029,vc=1030,Ua=1031;var Va=1033,Hs=33776,Ws=33777,Zs=33778,Js=33779,Io=35840,To=35841,Ro=35842,bo=35843,Bo=36196,Do=37492,Uo=37496,Vo=37808,Fo=37809,Lo=37810,_o=37811,ko=37812,Go=37813,No=37814,Po=37815,qo=37816,Oo=37817,Yo=37818,Qo=37819,zo=37820,Ho=37821,Ks=36492,Wo=36494,Zo=36495,wc=36283,Jo=36284,Ko=36285,Xo=36286;var Xs=2300,jo=2301,Nr=2302,dl=2400,fl=2401,pl=2402;var Fh=3200,Lh=3201;var _h=0,kh=1,bi="",me="srgb",Gn="srgb-linear",Ar="linear",Jt="srgb";var cn=7680;var Al=519,Gh=512,Nh=513,Ph=514,Cc=515,qh=516,Oh=517,Yh=518,Qh=519,ml=35044,Ic=35048;var Ge="300 es",mi=2e3,js=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gl=1234567,ns=Math.PI/180,as=180/Math.PI;function Nn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function Fa(n,t){return(n%t+t)%t}function zh(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Hh(n,t,e){return n!==t?(e-n)/(t-n):0}function ss(n,t,e){return(1-e)*n+e*t}function Wh(n,t,e,i){return ss(n,t,1-Math.exp(-e*i))}function Zh(n,t=1){return t-Math.abs(Fa(n,t*2)-t)}function Jh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jh(n,t){return n+Math.random()*(t-n)}function $h(n){return n*(.5-Math.random())}function tu(n){n!==void 0&&(gl=n);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eu(n){return n*ns}function iu(n){return n*as}function nu(n){return(n&n-1)===0&&n!==0}function su(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ru(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ou(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),A=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*A,a*c);break;case"YXY":n.set(l*A,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*A,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ei={DEG2RAD:ns,RAD2DEG:as,generateUUID:Nn,clamp:we,euclideanModulo:Fa,mapLinear:zh,inverseLerp:Hh,lerp:ss,damp:Wh,pingpong:Zh,smoothstep:Jh,smootherstep:Kh,randInt:Xh,randFloat:jh,randFloatSpread:$h,seededRandom:tu,degToRad:eu,radToDeg:iu,isPowerOfTwo:nu,ceilPowerOfTwo:su,floorPowerOfTwo:ru,setQuaternionFromProperEuler:ou,normalize:Se,denormalize:vn},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],A=i[5],m=i[8],y=s[0],p=s[3],f=s[6],I=s[1],M=s[4],g=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*y+a*I+l*b,r[3]=o*p+a*M+l*w,r[6]=o*f+a*g+l*T,r[1]=c*y+h*I+u*b,r[4]=c*p+h*M+u*w,r[7]=c*f+h*g+u*T,r[2]=d*y+A*I+m*b,r[5]=d*p+A*M+m*w,r[8]=d*f+A*g+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,A=c*r-o*l,m=e*u+i*d+s*A;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=A*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pr.makeScale(t,e)),this}rotate(t){return this.premultiply(Pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pr=new bt;function Tc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function au(){let n=$s("canvas");return n.style.display="block",n}var Ml={};function es(n){n in Ml||(Ml[n]=!0,console.warn(n))}function lu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ot={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bi?Ar:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xl=[.64,.33,.3,.6,.15,.06],yl=[.2126,.7152,.0722],El=[.3127,.329],Sl=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot.define({[Gn]:{primaries:xl,whitePoint:El,transfer:Ar,toXYZ:Sl,fromXYZ:vl,luminanceCoefficients:yl,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:xl,whitePoint:El,transfer:Jt,toXYZ:Sl,fromXYZ:vl,luminanceCoefficients:yl,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});var hn,$o=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hn===void 0&&(hn=$s("canvas")),hn.width=t.width,hn.height=t.height;let i=hn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uu=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qr(s[o].image)):r.push(qr(s[o]))}else r=qr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var du=0,Ae=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=Ee,o=oi,a=_e,l=je,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Nn(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=pc;Ae.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],A=l[5],m=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+A+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,g=(A+1)/2,b=(f+1)/2,w=(h+d)/4,T=(u+y)/4,B=(m+p)/4;return M>g&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=T/i):g>b?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=w/s,r=B/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=B/r),this.set(i,s,r,e),this}let I=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(I)<.001&&(I=1),this.x=(p-m)/I,this.y=(u-y)/I,this.z=(d-h)/I,this.w=Math.acos((c+A+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends Ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ae(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new tr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},er=class extends Ae{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Ae{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],A=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=A,t[e+2]=m,t[e+3]=y;return}if(u!==y||l!==d||c!==A||h!==m){let p=1-a,f=l*d+c*A+h*m+u*y,I=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let b=Math.sqrt(M),w=Math.atan2(b,f*I);p=Math.sin(p*w)/b,a=Math.sin(a*w)/b}let g=a*I;if(l=l*p+d*g,c=c*p+A*g,h=h*p+m*g,u=u*p+y*g,p===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],A=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*A-c*d,t[e+1]=l*m+h*d+c*u-a*A,t[e+2]=c*m+h*A+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),A=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*A*m,this._y=c*A*u-d*h*m,this._z=c*h*m+d*A*u,this._w=c*h*u-d*A*m;break;case"YXZ":this._x=d*h*u+c*A*m,this._y=c*A*u-d*h*m,this._z=c*h*m-d*A*u,this._w=c*h*u+d*A*m;break;case"ZXY":this._x=d*h*u-c*A*m,this._y=c*A*u+d*h*m,this._z=c*h*m+d*A*u,this._w=c*h*u-d*A*m;break;case"ZYX":this._x=d*h*u-c*A*m,this._y=c*A*u+d*h*m,this._z=c*h*m-d*A*u,this._w=c*h*u+d*A*m;break;case"YZX":this._x=d*h*u+c*A*m,this._y=c*A*u+d*h*m,this._z=c*h*m-d*A*u,this._w=c*h*u-d*A*m;break;case"XZY":this._x=d*h*u-c*A*m,this._y=c*A*u-d*h*m,this._z=c*h*m+d*A*u,this._w=c*h*u+d*A*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let A=.5/Math.sqrt(d+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(o-s)*A}else if(i>a&&i>u){let A=2*Math.sqrt(1+i-a-u);this._w=(h-l)/A,this._x=.25*A,this._y=(s+o)/A,this._z=(r+c)/A}else if(a>u){let A=2*Math.sqrt(1+a-i-u);this._w=(r-c)/A,this._x=(s+o)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+u-i-a);this._w=(o-s)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let A=1-e;return this._w=A*o+e*this._w,this._x=A*i+e*this._x,this._y=A*s+e*this._y,this._z=A*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Or=new D,wl=new Vi,Ki=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vs.copy(i.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xn),ws.subVectors(this.max,Xn),un.subVectors(t.a,Xn),dn.subVectors(t.b,Xn),fn.subVectors(t.c,Xn),vi.subVectors(dn,un),wi.subVectors(fn,dn),Ni.subVectors(un,fn);let e=[0,-vi.z,vi.y,0,-wi.z,wi.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,wi.z,0,-wi.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-wi.y,wi.x,0,-Ni.y,Ni.x,0];return!Yr(e,un,dn,fn,ws)||(e=[1,0,0,0,1,0,0,0,1],!Yr(e,un,dn,fn,ws))?!1:(Cs.crossVectors(vi,wi),e=[Cs.x,Cs.y,Cs.z],Yr(e,un,dn,fn,ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new D,new D,new D,new D,new D,new D,new D,new D],We=new D,vs=new Ki,un=new D,dn=new D,fn=new D,vi=new D,wi=new D,Ni=new D,Xn=new D,ws=new D,Cs=new D,Pi=new D;function Yr(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pi.fromArray(n,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=i.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fu=new Ki,jn=new D,Qr=new D,Fn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jn.subVectors(t,this.center);let e=jn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jn,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jn.copy(t.center).add(Qr)),this.expandByPoint(jn.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new D,zr=new D,Is=new D,Ci=new D,Hr=new D,Ts=new D,Wr=new D,Xi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zr.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(zr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Is),a=Ci.dot(this.direction),l=-Ci.dot(Is),c=Ci.lengthSq(),h=Math.abs(1-o*o),u,d,A,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,A=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),A=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),A=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),A=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),A=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),A=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),A=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zr).addScaledVector(Is,d),A}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){Hr.subVectors(e,t),Ts.subVectors(i,t),Wr.crossVectors(Hr,Ts);let o=this.direction.dot(Wr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(Ts.crossVectors(Ci,Ts));if(l<0)return null;let c=a*this.direction.dot(Hr.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(Wr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,A,m,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,A,m,y,p)}set(t,e,i,s,r,o,a,l,c,h,u,d,A,m,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=A,f[7]=m,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/pn.setFromMatrixColumn(t,0).length(),r=1/pn.setFromMatrixColumn(t,1).length(),o=1/pn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,A=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=A+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+A*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,A=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-A,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=A*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,A=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+A*a,e[1]=A+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,A=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-A,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=A*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,A=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+A,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=A*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,A=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=A*u-m,e[2]=m*u-A,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,Au)}lookAt(t,e,i){let s=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Ii.crossVectors(i,Fe),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Ii.crossVectors(i,Fe)),Ii.normalize(),Rs.crossVectors(Fe,Ii),s[0]=Ii.x,s[4]=Rs.x,s[8]=Fe.x,s[1]=Ii.y,s[5]=Rs.y,s[9]=Fe.y,s[2]=Ii.z,s[6]=Rs.z,s[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],A=i[13],m=i[2],y=i[6],p=i[10],f=i[14],I=i[3],M=i[7],g=i[11],b=i[15],w=s[0],T=s[4],B=s[8],S=s[12],x=s[1],R=s[5],k=s[9],_=s[13],q=s[2],W=s[6],O=s[10],X=s[14],Y=s[3],nt=s[7],ct=s[11],xt=s[15];return r[0]=o*w+a*x+l*q+c*Y,r[4]=o*T+a*R+l*W+c*nt,r[8]=o*B+a*k+l*O+c*ct,r[12]=o*S+a*_+l*X+c*xt,r[1]=h*w+u*x+d*q+A*Y,r[5]=h*T+u*R+d*W+A*nt,r[9]=h*B+u*k+d*O+A*ct,r[13]=h*S+u*_+d*X+A*xt,r[2]=m*w+y*x+p*q+f*Y,r[6]=m*T+y*R+p*W+f*nt,r[10]=m*B+y*k+p*O+f*ct,r[14]=m*S+y*_+p*X+f*xt,r[3]=I*w+M*x+g*q+b*Y,r[7]=I*T+M*R+g*W+b*nt,r[11]=I*B+M*k+g*O+b*ct,r[15]=I*S+M*_+g*X+b*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],A=t[14],m=t[3],y=t[7],p=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*A-i*l*A)+y*(+e*l*A-e*c*d+r*o*d-s*o*A+s*c*h-r*l*h)+p*(+e*c*u-e*a*A-r*o*u+i*o*A+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],A=t[11],m=t[12],y=t[13],p=t[14],f=t[15],I=u*p*c-y*d*c+y*l*A-a*p*A-u*l*f+a*d*f,M=m*d*c-h*p*c-m*l*A+o*p*A+h*l*f-o*d*f,g=h*y*c-m*u*c+m*a*A-o*y*A-h*a*f+o*u*f,b=m*u*l-h*y*l-m*a*d+o*y*d+h*a*p-o*u*p,w=e*I+i*M+s*g+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=I*T,t[1]=(y*d*r-u*p*r-y*s*A+i*p*A+u*s*f-i*d*f)*T,t[2]=(a*p*r-y*l*r+y*s*c-i*p*c-a*s*f+i*l*f)*T,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*A-i*l*A)*T,t[4]=M*T,t[5]=(h*p*r-m*d*r+m*s*A-e*p*A-h*s*f+e*d*f)*T,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*f-e*l*f)*T,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*A+e*l*A)*T,t[8]=g*T,t[9]=(m*u*r-h*y*r-m*i*A+e*y*A+h*i*f-e*u*f)*T,t[10]=(o*y*r-m*a*r+m*i*c-e*y*c-o*i*f+e*a*f)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*A-e*a*A)*T,t[12]=b*T,t[13]=(h*y*s-m*u*s+m*i*d-e*y*d-h*i*p+e*u*p)*T,t[14]=(m*a*s-o*y*s-m*i*l+e*y*l+o*i*p-e*a*p)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,A=r*h,m=r*u,y=o*h,p=o*u,f=a*u,I=l*c,M=l*h,g=l*u,b=i.x,w=i.y,T=i.z;return s[0]=(1-(y+f))*b,s[1]=(A+g)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(A-g)*w,s[5]=(1-(d+f))*w,s[6]=(p+I)*w,s[7]=0,s[8]=(m+M)*T,s[9]=(p-I)*T,s[10]=(1-(d+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=pn.set(s[0],s[1],s[2]).length(),o=pn.set(s[4],s[5],s[6]).length(),a=pn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ze.copy(this);let c=1/r,h=1/o,u=1/a;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=h,Ze.elements[5]*=h,Ze.elements[6]*=h,Ze.elements[8]*=u,Ze.elements[9]*=u,Ze.elements[10]*=u,e.setFromRotationMatrix(Ze),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),A,m;if(a===mi)A=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===js)A=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,A=(i+s)*h,m,y;if(a===mi)m=(o+r)*u,y=-2*u;else if(a===js)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-A,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},pn=new D,Ze=new ae,pu=new D(0,0,0),Au=new D(1,1,1),Ii=new D,Rs=new D,Fe=new D,Cl=new ae,Il=new Vi,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mu=0,Tl=new D,An=new Vi,di=new ae,bs=new D,$n=new D,gu=new D,Mu=new Vi,Rl=new D(1,0,0),bl=new D(0,1,0),Bl=new D(0,0,1),Dl={type:"added"},xu={type:"removed"},mn={type:"childadded",child:null},Zr={type:"childremoved",child:null},Ue=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Mi,i=new Vi,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new bt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bs.copy(t):bs.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt($n,bs,this.up):di.lookAt(bs,$n,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),An.setFromRotationMatrix(di),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),mn.child=t,this.dispatchEvent(mn),mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),mn.child=t,this.dispatchEvent(mn),mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,t,gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,Mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),A=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),A.length>0&&(i.animations=A),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=new D,fi=new D,Jr=new D,pi=new D,gn=new D,Mn=new D,Ul=new D,Kr=new D,Xr=new D,jr=new D,$r=new he,to=new he,eo=new he,Wi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Je.subVectors(t,e),s.cross(Je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Je.subVectors(s,e),fi.subVectors(i,e),Jr.subVectors(t,e);let o=Je.dot(Je),a=Je.dot(fi),l=Je.dot(Jr),c=fi.dot(fi),h=fi.dot(Jr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,A=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-A-m,m,A)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $r.setScalar(0),to.setScalar(0),eo.setScalar(0),$r.fromBufferAttribute(t,e),to.fromBufferAttribute(t,i),eo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($r,r.x),o.addScaledVector(to,r.y),o.addScaledVector(eo,r.z),o}static isFrontFacing(t,e,i,s){return Je.subVectors(i,e),fi.subVectors(t,e),Je.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Je.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gn.subVectors(s,i),Mn.subVectors(r,i),Kr.subVectors(t,i);let l=gn.dot(Kr),c=Mn.dot(Kr);if(l<=0&&c<=0)return e.copy(i);Xr.subVectors(t,s);let h=gn.dot(Xr),u=Mn.dot(Xr);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(gn,o);jr.subVectors(t,r);let A=gn.dot(jr),m=Mn.dot(jr);if(m>=0&&A<=m)return e.copy(r);let y=A*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Mn,a);let p=h*m-A*u;if(p<=0&&u-h>=0&&A-m>=0)return Ul.subVectors(r,s),a=(u-h)/(u-h+(A-m)),e.copy(s).addScaledVector(Ul,a);let f=1/(p+y+d);return o=y*f,a=d*f,e.copy(i).addScaledVector(gn,o).addScaledVector(Mn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function io(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ot.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ot.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ot.workingColorSpace){if(t=Fa(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=io(o,r,t+1/3),this.g=io(o,r,t),this.b=io(o,r,t-1/3)}return Ot.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let i=Rc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Ot.fromWorkingColorSpace(ye.copy(this),t),Math.round(we(ye.r*255,0,255))*65536+Math.round(we(ye.g*255,0,255))*256+Math.round(we(ye.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ot.workingColorSpace){Ot.fromWorkingColorSpace(ye.copy(this),e);let i=ye.r,s=ye.g,r=ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=me){Ot.fromWorkingColorSpace(ye.copy(this),t);let e=ye.r,i=ye.g,s=ye.b;return t!==me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Bs);let i=ss(Ti.h,Bs.h,e),s=ss(Ti.s,Bs.s,e),r=ss(Ti.l,Bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ye=new Lt;Lt.NAMES=Rc;var yu=0,ji=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Nn(),this.name="",this.blending=Cn,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cn&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fo&&(i.blendSrc=this.blendSrc),this.blendDst!==po&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fi=class extends ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new D,Ds=new Ut,Qt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ml,this.updateRanges=[],this.gpuType=Xe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ml&&(t.usage=this.usage),t}};var ir=class extends Qt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nr=class extends Qt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends Qt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Eu=0,Ye=new ae,no=new Ue,xn=new D,Le=new Ki,ts=new Ki,pe=new D,re=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tc(t)?nr:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,i){return Ye.makeTranslation(t,e,i),this.applyMatrix4(Ye),this}scale(t,e,i){return Ye.makeScale(t,e,i),this.applyMatrix4(Ye),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xn).negate(),this.translate(xn.x,xn.y,xn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(pe.addVectors(Le.min,ts.min),Le.expandByPoint(pe),pe.addVectors(Le.max,ts.max),Le.expandByPoint(pe)):(Le.expandByPoint(ts.min),Le.expandByPoint(ts.max))}Le.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pe.fromBufferAttribute(a,c),l&&(xn.fromBufferAttribute(t,c),pe.add(xn)),s=Math.max(s,i.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<i.count;B++)a[B]=new D,l[B]=new D;let c=new D,h=new D,u=new D,d=new Ut,A=new Ut,m=new Ut,y=new D,p=new D;function f(B,S,x){c.fromBufferAttribute(i,B),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,B),A.fromBufferAttribute(r,S),m.fromBufferAttribute(r,x),h.sub(c),u.sub(c),A.sub(d),m.sub(d);let R=1/(A.x*m.y-m.x*A.y);isFinite(R)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-A.y).multiplyScalar(R),p.copy(u).multiplyScalar(A.x).addScaledVector(h,-m.x).multiplyScalar(R),a[B].add(y),a[S].add(y),a[x].add(y),l[B].add(p),l[S].add(p),l[x].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,S=I.length;B<S;++B){let x=I[B],R=x.start,k=x.count;for(let _=R,q=R+k;_<q;_+=3)f(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let M=new D,g=new D,b=new D,w=new D;function T(B){b.fromBufferAttribute(s,B),w.copy(b);let S=a[B];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),g.crossVectors(w,S);let R=g.dot(l[B])<0?-1:1;o.setXYZW(B,M.x,M.y,M.z,R)}for(let B=0,S=I.length;B<S;++B){let x=I[B],R=x.start,k=x.count;for(let _=R,q=R+k;_<q;_+=3)T(t.getX(_+0)),T(t.getX(_+1)),T(t.getX(_+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,A=i.count;d<A;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,A=t.count;d<A;d+=3){let m=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,A=e.count;d<A;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),A=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?A=l[y]*a.data.stride+a.offset:A=l[y]*h;for(let f=0;f<h;f++)d[m++]=c[A++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],A=t(d,i);l.push(A)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let A=c[u];h.push(A.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,A=u.length;d<A;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new ae,qi=new Xi,Us=new Fn,Fl=new D,Vs=new D,Fs=new D,Ls=new D,so=new D,_s=new D,Ll=new D,ks=new D,ne=class extends Ue{constructor(t=new re,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(so.fromBufferAttribute(u,t),o?_s.addScaledVector(so,h):_s.addScaledVector(so.sub(e),h))}e.add(_s)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Us.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Us,Fl)===null||qi.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],f=o[p.materialIndex],I=Math.max(p.start,A.start),M=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let g=I,b=M;g<b;g+=3){let w=a.getX(g),T=a.getX(g+1),B=a.getX(g+2);s=Gs(this,f,t,i,c,h,u,w,T,B),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,A.start),y=Math.min(a.count,A.start+A.count);for(let p=m,f=y;p<f;p+=3){let I=a.getX(p),M=a.getX(p+1),g=a.getX(p+2);s=Gs(this,o,t,i,c,h,u,I,M,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],f=o[p.materialIndex],I=Math.max(p.start,A.start),M=Math.min(l.count,Math.min(p.start+p.count,A.start+A.count));for(let g=I,b=M;g<b;g+=3){let w=g,T=g+1,B=g+2;s=Gs(this,f,t,i,c,h,u,w,T,B),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,A.start),y=Math.min(l.count,A.start+A.count);for(let p=m,f=y;p<f;p+=3){let I=p,M=p+1,g=p+2;s=Gs(this,o,t,i,c,h,u,I,M,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Su(n,t,e,i,s,r,o,a){let l;if(t.side===Be?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;ks.copy(a),ks.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ks);return c<e.near||c>e.far?null:{distance:c,point:ks.clone(),object:n}}function Gs(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Vs),n.getVertexPosition(l,Fs),n.getVertexPosition(c,Ls);let h=Su(n,t,e,i,Vs,Fs,Ls,Ll);if(h){let u=new D;Wi.getBarycoord(Ll,Vs,Fs,Ls,u),s&&(h.uv=Wi.getInterpolatedAttribute(s,a,l,c,u,new Ut)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,a,l,c,u,new Ut)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Wi.getNormal(Vs,Fs,Ls,d.normal),h.face=d,h.barycoord=u}return h}var cs=class n extends re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,A=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function m(y,p,f,I,M,g,b,w,T,B,S){let x=g/T,R=b/B,k=g/2,_=b/2,q=w/2,W=T+1,O=B+1,X=0,Y=0,nt=new D;for(let ct=0;ct<O;ct++){let xt=ct*R-_;for(let Vt=0;Vt<W;Vt++){let Xt=Vt*x-k;nt[y]=Xt*I,nt[p]=xt*M,nt[f]=q,c.push(nt.x,nt.y,nt.z),nt[y]=0,nt[p]=0,nt[f]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Vt/T),u.push(1-ct/B),X+=1}}for(let ct=0;ct<B;ct++)for(let xt=0;xt<T;xt++){let Vt=d+xt+W*ct,Xt=d+xt+W*(ct+1),H=d+(xt+1)+W*(ct+1),tt=d+(xt+1)+W*ct;l.push(Vt,Xt,tt),l.push(Xt,H,tt),Y+=6}a.addGroup(A,Y,S),A+=Y,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ln(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ve(n){let t={};for(let e=0;e<n.length;e++){let i=Ln(n[e]);for(let s in i)t[s]=i[s]}return t}function vu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ot.workingColorSpace}var wu={clone:Ln,merge:ve},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ln(t.uniforms),this.uniformsGroups=vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},sr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new D,_l=new Ut,kl=new Ut,ge=class extends sr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,_l,kl),e.subVectors(kl,_l)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ns*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yn=-90,En=1,ia=class extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ge(yn,En,t,e);s.layers=this.layers,this.add(s);let r=new ge(yn,En,t,e);r.layers=this.layers,this.add(r);let o=new ge(yn,En,t,e);o.layers=this.layers,this.add(o);let a=new ge(yn,En,t,e);a.layers=this.layers,this.add(a);let l=new ge(yn,En,t,e);l.layers=this.layers,this.add(l);let c=new ge(yn,En,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,A),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},rr=class extends Ae{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bn,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},na=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new rr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ee}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Bi});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ee),new ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ro=new D,Tu=new D,Ru=new bt,Ke=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ro.subVectors(i,e).cross(Tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ro),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Fn,Ns=new D,or=class{constructor(t=new Ke,e=new Ke,i=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],A=s[8],m=s[9],y=s[10],p=s[11],f=s[12],I=s[13],M=s[14],g=s[15];if(i[0].setComponents(l-r,d-c,p-A,g-f).normalize(),i[1].setComponents(l+r,d+c,p+A,g+f).normalize(),i[2].setComponents(l+o,d+h,p+m,g+I).normalize(),i[3].setComponents(l-o,d-h,p-m,g-I).normalize(),i[4].setComponents(l-a,d-u,p-y,g-M).normalize(),e===mi)i[5].setComponents(l+a,d+u,p+y,g+M).normalize();else if(e===js)i[5].setComponents(a,u,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ns.x=s.normal.x>0?t.max.x:t.min.x,Ns.y=s.normal.y>0?t.max.y:t.min.y,Ns.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bc(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bu(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let A;if(c instanceof Float32Array)A=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?A=n.HALF_FLOAT:A=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)A=n.SHORT;else if(c instanceof Uint32Array)A=n.UNSIGNED_INT;else if(c instanceof Int32Array)A=n.INT;else if(c instanceof Int8Array)A=n.BYTE;else if(c instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:A,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((A,m)=>A.start-m.start);let d=0;for(let A=1;A<u.length;A++){let m=u[d],y=u[A];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let A=0,m=u.length;A<m;A++){let y=u[A];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xi=class n extends re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,A=[],m=[],y=[],p=[];for(let f=0;f<h;f++){let I=f*d-o;for(let M=0;M<c;M++){let g=M*u-r;m.push(g,-I,0),y.push(0,0,1),p.push(M/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let I=0;I<a;I++){let M=I+c*f,g=I+c*(f+1),b=I+1+c*(f+1),w=I+1+c*f;A.push(M,g,w),A.push(g,b,w)}this.setIndex(A),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,Qu=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ed=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,od="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Rd=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,kf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gf=`#define DISTANCE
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
}`,Nf=`#define DISTANCE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,zf=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Zf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,Xf=`#define NORMAL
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
}`,jf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,tp=`#define STANDARD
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
}`,ep=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,np=`#define TOON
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
}`,sp=`uniform float size;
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,ap=`uniform vec3 color;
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
}`,lp=`uniform float rotation;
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
}`,cp=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Bu,alphahash_pars_fragment:Du,alphamap_fragment:Uu,alphamap_pars_fragment:Vu,alphatest_fragment:Fu,alphatest_pars_fragment:Lu,aomap_fragment:_u,aomap_pars_fragment:ku,batching_pars_vertex:Gu,batching_vertex:Nu,begin_vertex:Pu,beginnormal_vertex:qu,bsdfs:Ou,iridescence_fragment:Yu,bumpmap_pars_fragment:Qu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Zu,color_fragment:Ju,color_pars_fragment:Ku,color_pars_vertex:Xu,color_vertex:ju,common:$u,cube_uv_reflection_fragment:td,defaultnormal_vertex:ed,displacementmap_pars_vertex:id,displacementmap_vertex:nd,emissivemap_fragment:sd,emissivemap_pars_fragment:rd,colorspace_fragment:od,colorspace_pars_fragment:ad,envmap_fragment:ld,envmap_common_pars_fragment:cd,envmap_pars_fragment:hd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Sd,envmap_vertex:dd,fog_vertex:fd,fog_pars_vertex:pd,fog_fragment:Ad,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:Md,lights_lambert_fragment:xd,lights_lambert_pars_fragment:yd,lights_pars_begin:Ed,lights_toon_fragment:vd,lights_toon_pars_fragment:wd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Id,lights_physical_fragment:Td,lights_physical_pars_fragment:Rd,lights_fragment_begin:bd,lights_fragment_maps:Bd,lights_fragment_end:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Ld,map_fragment:_d,map_pars_fragment:kd,map_particle_fragment:Gd,map_particle_pars_fragment:Nd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:qd,morphinstance_vertex:Od,morphcolor_vertex:Yd,morphnormal_vertex:Qd,morphtarget_pars_vertex:zd,morphtarget_vertex:Hd,normal_fragment_begin:Wd,normal_fragment_maps:Zd,normal_pars_fragment:Jd,normal_pars_vertex:Kd,normal_vertex:Xd,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:tf,clearcoat_pars_fragment:ef,iridescence_pars_fragment:nf,opaque_fragment:sf,packing:rf,premultiplied_alpha_fragment:of,project_vertex:af,dithering_fragment:lf,dithering_pars_fragment:cf,roughnessmap_fragment:hf,roughnessmap_pars_fragment:uf,shadowmap_pars_fragment:df,shadowmap_pars_vertex:ff,shadowmap_vertex:pf,shadowmask_pars_fragment:Af,skinbase_vertex:mf,skinning_pars_vertex:gf,skinning_vertex:Mf,skinnormal_vertex:xf,specularmap_fragment:yf,specularmap_pars_fragment:Ef,tonemapping_fragment:Sf,tonemapping_pars_fragment:vf,transmission_fragment:wf,transmission_pars_fragment:Cf,uv_pars_fragment:If,uv_pars_vertex:Tf,uv_vertex:Rf,worldpos_vertex:bf,background_vert:Bf,background_frag:Df,backgroundCube_vert:Uf,backgroundCube_frag:Vf,cube_vert:Ff,cube_frag:Lf,depth_vert:_f,depth_frag:kf,distanceRGBA_vert:Gf,distanceRGBA_frag:Nf,equirect_vert:Pf,equirect_frag:qf,linedashed_vert:Of,linedashed_frag:Yf,meshbasic_vert:Qf,meshbasic_frag:zf,meshlambert_vert:Hf,meshlambert_frag:Wf,meshmatcap_vert:Zf,meshmatcap_frag:Jf,meshnormal_vert:Kf,meshnormal_frag:Xf,meshphong_vert:jf,meshphong_frag:$f,meshphysical_vert:tp,meshphysical_frag:ep,meshtoon_vert:ip,meshtoon_frag:np,points_vert:sp,points_frag:rp,shadow_vert:op,shadow_frag:ap,sprite_vert:lp,sprite_frag:cp},et={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},si={basic:{uniforms:ve([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:ve([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:ve([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:ve([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:ve([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:ve([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:ve([et.points,et.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:ve([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:ve([et.common,et.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:ve([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:ve([et.sprite,et.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:ve([et.common,et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:ve([et.lights,et.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};si.physical={uniforms:ve([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var Ps={r:0,b:0,g:0},Yi=new Mi,hp=new ae;function up(n,t,e,i,s,r,o){let a=new Lt(0),l=r===!0?0:1,c,h,u=null,d=0,A=null;function m(I){let M=I.isScene===!0?I.background:null;return M&&M.isTexture&&(M=(I.backgroundBlurriness>0?e:t).get(M)),M}function y(I){let M=!1,g=m(I);g===null?f(a,l):g&&g.isColor&&(f(g,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(I,M){let g=m(M);g&&(g.isCubeTexture||g.mapping===pr)?(h===void 0&&(h=new ne(new cs(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ln(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(M.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(Yi)),h.material.toneMapped=Ot.getTransfer(g.colorSpace)!==Jt,(u!==g||d!==g.version||A!==n.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,A=n.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ne(new xi(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ln(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(g.colorSpace)!==Jt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||A!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,A=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function f(I,M){I.getRGB(Ps,bc(n)),i.buffers.color.setClear(Ps.r,Ps.g,Ps.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,f(a,l)},render:y,addToRenderList:p}}function dp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(x,R,k,_,q){let W=!1,O=u(_,k,R);r!==O&&(r=O,c(r.object)),W=A(x,_,k,q),W&&m(x,_,k,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,g(x,R,k,_),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,R,k){let _=k.wireframe===!0,q=i[x.id];q===void 0&&(q={},i[x.id]=q);let W=q[R.id];W===void 0&&(W={},q[R.id]=W);let O=W[_];return O===void 0&&(O=d(l()),W[_]=O),O}function d(x){let R=[],k=[],_=[];for(let q=0;q<e;q++)R[q]=0,k[q]=0,_[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:_,object:x,attributes:{},index:null}}function A(x,R,k,_){let q=r.attributes,W=R.attributes,O=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let ct=q[Y],xt=W[Y];if(xt===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(xt=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(xt=x.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;O++}return r.attributesNum!==O||r.index!==_}function m(x,R,k,_){let q={},W=R.attributes,O=0,X=k.getAttributes();for(let Y in X)if(X[Y].location>=0){let ct=W[Y];ct===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));let xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),q[Y]=xt,O++}r.attributes=q,r.attributesNum=O,r.index=_}function y(){let x=r.newAttributes;for(let R=0,k=x.length;R<k;R++)x[R]=0}function p(x){f(x,0)}function f(x,R){let k=r.newAttributes,_=r.enabledAttributes,q=r.attributeDivisors;k[x]=1,_[x]===0&&(n.enableVertexAttribArray(x),_[x]=1),q[x]!==R&&(n.vertexAttribDivisor(x,R),q[x]=R)}function I(){let x=r.newAttributes,R=r.enabledAttributes;for(let k=0,_=R.length;k<_;k++)R[k]!==x[k]&&(n.disableVertexAttribArray(k),R[k]=0)}function M(x,R,k,_,q,W,O){O===!0?n.vertexAttribIPointer(x,R,k,q,W):n.vertexAttribPointer(x,R,k,_,q,W)}function g(x,R,k,_){y();let q=_.attributes,W=k.getAttributes(),O=R.defaultAttributeValues;for(let X in W){let Y=W[X];if(Y.location>=0){let nt=q[X];if(nt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),nt!==void 0){let ct=nt.normalized,xt=nt.itemSize,Vt=t.get(nt);if(Vt===void 0)continue;let Xt=Vt.buffer,H=Vt.type,tt=Vt.bytesPerElement,mt=H===n.INT||H===n.UNSIGNED_INT||nt.gpuType===Ra;if(nt.isInterleavedBufferAttribute){let st=nt.data,vt=st.stride,It=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Ft=0;Ft<Y.locationSize;Ft++)f(Y.location+Ft,st.meshPerAttribute);x.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ft=0;Ft<Y.locationSize;Ft++)p(Y.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Ft=0;Ft<Y.locationSize;Ft++)M(Y.location+Ft,xt/Y.locationSize,H,ct,vt*tt,(It+xt/Y.locationSize*Ft)*tt,mt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<Y.locationSize;st++)f(Y.location+st,nt.meshPerAttribute);x.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<Y.locationSize;st++)p(Y.location+st);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let st=0;st<Y.locationSize;st++)M(Y.location+st,xt/Y.locationSize,H,ct,xt*tt,xt/Y.locationSize*st*tt,mt)}}else if(O!==void 0){let ct=O[X];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(Y.location,ct);break;case 3:n.vertexAttrib3fv(Y.location,ct);break;case 4:n.vertexAttrib4fv(Y.location,ct);break;default:n.vertexAttrib1fv(Y.location,ct)}}}}I()}function b(){B();for(let x in i){let R=i[x];for(let k in R){let _=R[k];for(let q in _)h(_[q].object),delete _[q];delete R[k]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;let R=i[x.id];for(let k in R){let _=R[k];for(let q in _)h(_[q].object),delete _[q];delete R[k]}delete i[x.id]}function T(x){for(let R in i){let k=i[R];if(k[x.id]===void 0)continue;let _=k[x.id];for(let q in _)h(_[q].object),delete _[q];delete k[x.id]}}function B(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:p,disableUnusedAttributes:I}}function fp(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let A=0;for(let m=0;m<u;m++)A+=h[m];e.update(A,i,1)}function l(c,h,u,d){if(u===0)return;let A=t.get("WEBGL_multi_draw");if(A===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{A.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==_e&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let B=T===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==je&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xe&&!B)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),A=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:A,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:I,maxVaryings:M,maxFragmentUniforms:g,vertexTextures:b,maxSamples:w}}function Ap(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ke,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let A=u.length!==0||d||i!==0||s;return s=d,i=u.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,A){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let I=r?0:i,M=I*4,g=f.clippingState||null;l.value=g,g=h(m,d,M,A);for(let b=0;b!==M;++b)g[b]=e[b];f.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,A,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let f=A+y*4,I=d.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,g=A;M!==y;++M,g+=4)o.copy(u[M]).applyMatrix4(I,a),o.normal.toArray(p,g),p[g+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function mp(n){let t=new WeakMap;function e(o,a){return a===So?o.mapping=Bn:a===vo&&(o.mapping=Dn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===So||a===vo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new na(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hs=class extends sr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wn=4,Gl=[.125,.215,.35,.446,.526,.582],Zi=20,oo=new hs,Nl=new Lt,ao=null,lo=0,co=0,ho=!1,zi=(1+Math.sqrt(5))/2,Sn=1/zi,Pl=[new D(-zi,Sn,0),new D(zi,Sn,0),new D(-Sn,0,zi),new D(Sn,0,zi),new D(0,zi,-Sn),new D(0,zi,Sn),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ao=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,lo,co),this._renderer.xr.enabled=ho,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bn||t.mapping===Dn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:en,format:_e,colorSpace:Gn,depthBuffer:!1},s=ql(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gp(r)),this._blurMaterial=Mp(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,i,s){let a=new ge(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nl),h.toneMapping=ai,h.autoClear=!1;let A=new Fi({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new ne(new cs,A),y=!1,p=t.background;p?p.isColor&&(A.color.copy(p),t.background=null,y=!0):(A.color.copy(Nl),y=!0);for(let f=0;f<6;f++){let I=f%3;I===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):I===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let M=this._cubeSize;qs(s,I*M,f>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bn||t.mapping===Dn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,oo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pl[(s-r-1)%Pl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[s],c),d=c.uniforms,A=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*A):2*Math.PI/(2*Zi-1),y=r/m,p=isFinite(r)?1+Math.floor(h*y):Zi;p>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);let f=[],I=0;for(let T=0;T<Zi;++T){let B=T/y,S=Math.exp(-B*B/2);f.push(S),T===0?I+=S:T<p&&(I+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/I;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;let g=this._sizeLods[s],b=3*g*(s>M-wn?s-M+wn:0),w=4*(this._cubeSize-g);qs(e,b,w,3*g,2*g),l.setRenderTarget(e),l.render(u,oo)}};function gp(n){let t=[],e=[],i=[],s=n,r=n-wn+1+Gl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-wn?l=Gl[o-n+wn-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],A=6,m=6,y=3,p=2,f=1,I=new Float32Array(y*m*A),M=new Float32Array(p*m*A),g=new Float32Array(f*m*A);for(let w=0;w<A;w++){let T=w%3*2/3-1,B=w>2?0:-1,S=[T,B,0,T+2/3,B,0,T+2/3,B+1,0,T,B,0,T+2/3,B+1,0,T,B+1,0];I.set(S,y*m*w),M.set(d,p*m*w);let x=[w,w,w,w,w,w];g.set(x,f*m*w)}let b=new re;b.setAttribute("position",new Qt(I,y)),b.setAttribute("uv",new Qt(M,p)),b.setAttribute("faceIndex",new Qt(g,f)),t.push(b),s>wn&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ql(n,t,e){let i=new $e(n,t,e);return i.texture.mapping=pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mp(n,t,e){let i=new Float32Array(Zi),s=new D(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:La(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ol(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:La(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Yl(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:La(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function La(){return`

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
	`}function xp(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===So||l===vo,h=l===Bn||l===Dn;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ar(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let A=a.image;return c&&A&&A.height>0||h&&A&&s(A)?(e===null&&(e=new ar(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function yp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ep(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let p=0,f=y.length;p<f;p++)t.remove(y[p])}d.removeEventListener("dispose",o),delete s[d.id];let A=r.get(d);A&&(t.remove(A),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let A=u.morphAttributes;for(let m in A){let y=A[m];for(let p=0,f=y.length;p<f;p++)t.update(y[p],n.ARRAY_BUFFER)}}function c(u){let d=[],A=u.index,m=u.attributes.position,y=0;if(A!==null){let I=A.array;y=A.version;for(let M=0,g=I.length;M<g;M+=3){let b=I[M+0],w=I[M+1],T=I[M+2];d.push(b,w,w,T,T,b)}}else if(m!==void 0){let I=m.array;y=m.version;for(let M=0,g=I.length/3-1;M<g;M+=3){let b=M+0,w=M+1,T=M+2;d.push(b,w,w,T,T,b)}}else return;let p=new(Tc(d)?nr:ir)(d,1);p.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let A=u.index;A!==null&&d.version<A.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sp(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,A){n.drawElements(i,A,r,d*o),e.update(A,i,1)}function c(d,A,m){m!==0&&(n.drawElementsInstanced(i,A,r,d*o,m),e.update(A,i,m))}function h(d,A,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,A,0,r,d,0,m);let p=0;for(let f=0;f<m;f++)p+=A[f];e.update(p,i,1)}function u(d,A,m,y){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,A[f],y[f]);else{p.multiDrawElementsInstancedWEBGL(i,A,0,r,d,0,y,0,m);let f=0;for(let I=0;I<m;I++)f+=A[I]*y[I];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wp(n,t,e){let i=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let A=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],M=0;A===!0&&(M=1),m===!0&&(M=2),y===!0&&(M=3);let g=a.attributes.position.count*M,b=1;g>t.maxTextureSize&&(b=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let w=new Float32Array(g*b*4*u),T=new er(w,g,b,u);T.type=Xe,T.needsUpdate=!0;let B=M*4;for(let x=0;x<u;x++){let R=p[x],k=f[x],_=I[x],q=g*b*4*x;for(let W=0;W<R.count;W++){let O=W*B;A===!0&&(s.fromBufferAttribute(R,W),w[q+O+0]=s.x,w[q+O+1]=s.y,w[q+O+2]=s.z,w[q+O+3]=0),m===!0&&(s.fromBufferAttribute(k,W),w[q+O+4]=s.x,w[q+O+5]=s.y,w[q+O+6]=s.z,w[q+O+7]=0),y===!0&&(s.fromBufferAttribute(_,W),w[q+O+8]=s.x,w[q+O+9]=s.y,w[q+O+10]=s.z,w[q+O+11]=_.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ut(g,b)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let A=0;for(let y=0;y<c.length;y++)A+=c[y];let m=a.morphTargetsRelative?1:1-A;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Cp(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var lr=class extends Ae{constructor(t,e,i,s,r,o,a,l,c,h=In){if(h!==In&&h!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===In&&(i=Ji),i===void 0&&h===Vn&&(i=Un),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dc=new Ae,Ql=new lr(1,1),Uc=new er,Vc=new ea,Fc=new rr,zl=[],Hl=[],Wl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function Pn(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function de(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mr(n,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ip(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2fv(this.addr,t),fe(e,t)}}function Rp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;n.uniform3fv(this.addr,t),fe(e,t)}}function bp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4fv(this.addr,t),fe(e,t)}}function Bp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Jl.set(i),n.uniformMatrix2fv(this.addr,!1,Jl),fe(e,i)}}function Dp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Zl.set(i),n.uniformMatrix3fv(this.addr,!1,Zl),fe(e,i)}}function Up(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Wl.set(i),n.uniformMatrix4fv(this.addr,!1,Wl),fe(e,i)}}function Vp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2iv(this.addr,t),fe(e,t)}}function Lp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3iv(this.addr,t),fe(e,t)}}function _p(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4iv(this.addr,t),fe(e,t)}}function kp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2uiv(this.addr,t),fe(e,t)}}function Np(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3uiv(this.addr,t),fe(e,t)}}function Pp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4uiv(this.addr,t),fe(e,t)}}function qp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ql.compareFunction=Cc,r=Ql):r=Dc,e.setTexture2D(t||r,s)}function Op(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vc,s)}function Yp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Fc,s)}function Qp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Uc,s)}function zp(n){switch(n){case 5126:return Ip;case 35664:return Tp;case 35665:return Rp;case 35666:return bp;case 35674:return Bp;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Vp;case 35667:case 35671:return Fp;case 35668:case 35672:return Lp;case 35669:case 35673:return _p;case 5125:return kp;case 36294:return Gp;case 36295:return Np;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Qp}}function Hp(n,t){n.uniform1fv(this.addr,t)}function Wp(n,t){let e=Pn(t,this.size,2);n.uniform2fv(this.addr,e)}function Zp(n,t){let e=Pn(t,this.size,3);n.uniform3fv(this.addr,e)}function Jp(n,t){let e=Pn(t,this.size,4);n.uniform4fv(this.addr,e)}function Kp(n,t){let e=Pn(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xp(n,t){let e=Pn(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jp(n,t){let e=Pn(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $p(n,t){n.uniform1iv(this.addr,t)}function tA(n,t){n.uniform2iv(this.addr,t)}function eA(n,t){n.uniform3iv(this.addr,t)}function iA(n,t){n.uniform4iv(this.addr,t)}function nA(n,t){n.uniform1uiv(this.addr,t)}function sA(n,t){n.uniform2uiv(this.addr,t)}function rA(n,t){n.uniform3uiv(this.addr,t)}function oA(n,t){n.uniform4uiv(this.addr,t)}function aA(n,t,e){let i=this.cache,s=t.length,r=mr(e,s);de(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dc,r[o])}function lA(n,t,e){let i=this.cache,s=t.length,r=mr(e,s);de(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vc,r[o])}function cA(n,t,e){let i=this.cache,s=t.length,r=mr(e,s);de(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fc,r[o])}function hA(n,t,e){let i=this.cache,s=t.length,r=mr(e,s);de(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uc,r[o])}function uA(n){switch(n){case 5126:return Hp;case 35664:return Wp;case 35665:return Zp;case 35666:return Jp;case 35674:return Kp;case 35675:return Xp;case 35676:return jp;case 5124:case 35670:return $p;case 35667:case 35671:return tA;case 35668:case 35672:return eA;case 35669:case 35673:return iA;case 5125:return nA;case 36294:return sA;case 36295:return rA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return hA}}var sa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zp(e.type)}},ra=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uA(e.type)}},oa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},uo=/(\w+)(\])?(\[|\.)?/g;function Kl(n,t){n.seq.push(t),n.map[t.id]=t}function dA(n,t,e){let i=n.name,s=i.length;for(uo.lastIndex=0;;){let r=uo.exec(i),o=uo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kl(e,c===void 0?new sa(a,n,t):new ra(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new oa(a),Kl(e,u)),e=u}}}var Rn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dA(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xl(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fA=37297,pA=0;function AA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jl=new bt;function mA(n){Ot._getMatrix(jl,Ot.workingColorSpace,n);let t=`mat3( ${jl.elements.map(e=>e.toFixed(4))} )`;switch(Ot.getTransfer(n)){case Ar:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $l(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+AA(n.getShaderSource(t),o)}else return s}function gA(n,t){let e=mA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function MA(n,t){let e;switch(t){case Ih:e="Linear";break;case Th:e="Reinhard";break;case Rh:e="Cineon";break;case bh:e="ACESFilmic";break;case Dh:e="AgX";break;case Uh:e="Neutral";break;case Bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Os=new D;function xA(){Ot.getLuminanceCoefficients(Os);let n=Os.x.toFixed(4),t=Os.y.toFixed(4),e=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function EA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function SA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function is(n){return n!==""}function tc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ec(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vA=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(n){return n.replace(vA,CA)}var wA=new Map;function CA(n,t){let e=Dt[t];if(e===void 0){let i=wA.get(t);if(i!==void 0)e=Dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}var IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(n){return n.replace(IA,TA)}function TA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function RA(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function bA(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bn:case Dn:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function BA(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Dn:t="ENVMAP_MODE_REFRACTION";break}return t}function DA(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case wh:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function UA(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function VA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=RA(e),c=bA(e),h=BA(e),u=DA(e),d=UA(e),A=yA(e),m=EA(r),y=s.createProgram(),p,f,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(is).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(is).join(`
`),f.length>0&&(f+=`
`)):(p=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),f=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Dt.tonemapping_pars_fragment:"",e.toneMapping!==ai?MA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,gA("linearToOutputTexel",e.outputColorSpace),xA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),o=aa(o),o=tc(o,e),o=ec(o,e),a=aa(a),a=tc(a,e),a=ec(a,e),o=ic(o),a=ic(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,p=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Ge?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ge?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=I+p+o,g=I+f+a,b=Xl(s,s.VERTEX_SHADER,M),w=Xl(s,s.FRAGMENT_SHADER,g);s.attachShader(y,b),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(R){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(y).trim(),_=s.getShaderInfoLog(b).trim(),q=s.getShaderInfoLog(w).trim(),W=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,b,w);else{let X=$l(s,b,"vertex"),Y=$l(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+X+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(_===""||q==="")&&(O=!1);O&&(R.diagnostics={runnable:W,programLog:k,vertexShader:{log:_,prefix:p},fragmentShader:{log:q,prefix:f}})}s.deleteShader(b),s.deleteShader(w),B=new Rn(s,y),S=SA(s,y)}let B;this.getUniforms=function(){return B===void 0&&T(this),B};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,fA)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pA++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=w,this}var FA=0,la=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ca(t),e.set(t,i)),i}},ca=class{constructor(t){this.id=FA++,this.code=t,this.usedTimes=0}};function LA(n,t,e,i,s,r,o){let a=new ls,l=new la,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,A=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,x,R,k,_){let q=k.fog,W=_.geometry,O=S.isMeshStandardMaterial?k.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),Y=X&&X.mapping===pr?X.image.height:null,nt=m[S.type];S.precision!==null&&(A=s.getMaxPrecision(S.precision),A!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",A,"instead."));let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=ct!==void 0?ct.length:0,Vt=0;W.morphAttributes.position!==void 0&&(Vt=1),W.morphAttributes.normal!==void 0&&(Vt=2),W.morphAttributes.color!==void 0&&(Vt=3);let Xt,H,tt,mt;if(nt){let Wt=si[nt];Xt=Wt.vertexShader,H=Wt.fragmentShader}else Xt=S.vertexShader,H=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),mt=l.getFragmentShaderID(S);let st=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),It=_.isInstancedMesh===!0,Ft=_.isBatchedMesh===!0,oe=!!S.map,Pt=!!S.matcap,ce=!!X,L=!!S.aoMap,qe=!!S.lightMap,kt=!!S.bumpMap,Gt=!!S.normalMap,Et=!!S.displacementMap,te=!!S.emissiveMap,yt=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,G=S.clearcoat>0,Z=S.dispersion>0,K=S.iridescence>0,z=S.sheen>0,gt=S.transmission>0,rt=E&&!!S.anisotropyMap,ht=G&&!!S.clearcoatMap,qt=G&&!!S.clearcoatNormalMap,j=G&&!!S.clearcoatRoughnessMap,ut=K&&!!S.iridescenceMap,St=K&&!!S.iridescenceThicknessMap,wt=z&&!!S.sheenColorMap,dt=z&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,Bt=!!S.specularColorMap,jt=!!S.specularIntensityMap,U=gt&&!!S.transmissionMap,it=gt&&!!S.thicknessMap,Q=!!S.gradientMap,J=!!S.alphaMap,lt=S.alphaTest>0,ot=!!S.alphaHash,Tt=!!S.extensions,le=ai;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(le=n.toneMapping);let Me={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Xt,fragmentShader:H,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:A,batching:Ft,batchingColor:Ft&&_._colorsTexture!==null,instancing:It,instancingColor:It&&_.instanceColor!==null,instancingMorph:It&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Gn,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:Pt,envMap:ce,envMapMode:ce&&X.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:qe,bumpMap:kt,normalMap:Gt,displacementMap:d&&Et,emissiveMap:te,normalMapObjectSpace:Gt&&S.normalMapType===kh,normalMapTangentSpace:Gt&&S.normalMapType===_h,metalnessMap:yt,roughnessMap:C,anisotropy:E,anisotropyMap:rt,clearcoat:G,clearcoatMap:ht,clearcoatNormalMap:qt,clearcoatRoughnessMap:j,dispersion:Z,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:z,sheenColorMap:wt,sheenRoughnessMap:dt,specularMap:Nt,specularColorMap:Bt,specularIntensityMap:jt,transmission:gt,transmissionMap:U,thicknessMap:it,gradientMap:Q,opaque:S.transparent===!1&&S.blending===Cn&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:lt,alphaHash:ot,combine:S.combine,mapUv:oe&&y(S.map.channel),aoMapUv:L&&y(S.aoMap.channel),lightMapUv:qe&&y(S.lightMap.channel),bumpMapUv:kt&&y(S.bumpMap.channel),normalMapUv:Gt&&y(S.normalMap.channel),displacementMapUv:Et&&y(S.displacementMap.channel),emissiveMapUv:te&&y(S.emissiveMap.channel),metalnessMapUv:yt&&y(S.metalnessMap.channel),roughnessMapUv:C&&y(S.roughnessMap.channel),anisotropyMapUv:rt&&y(S.anisotropyMap.channel),clearcoatMapUv:ht&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:St&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(S.sheenRoughnessMap.channel),specularMapUv:Nt&&y(S.specularMap.channel),specularColorMapUv:Bt&&y(S.specularColorMap.channel),specularIntensityMapUv:jt&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:it&&y(S.thicknessMap.channel),alphaMapUv:J&&y(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Gt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!W.attributes.uv&&(oe||J),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:_.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Vt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===Jt,decodeVideoTextureEmissive:te&&S.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(S.emissiveMap.colorSpace)===Jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function f(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(I(x,S),M(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function I(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let x=m[S.type],R;if(x){let k=si[x];R=wu.clone(k.uniforms)}else R=S.uniforms;return R}function b(S,x){let R;for(let k=0,_=h.length;k<_;k++){let q=h[k];if(q.cacheKey===x){R=q,++R.usedTimes;break}}return R===void 0&&(R=new VA(n,x,S,r),h.push(R)),R}function w(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function B(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:B}}function _A(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function kA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,A,m,y,p){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:A,groupOrder:m,renderOrder:u.renderOrder,z:y,group:p},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=A,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=y,f.group=p),t++,f}function a(u,d,A,m,y,p){let f=o(u,d,A,m,y,p);A.transmission>0?i.push(f):A.transparent===!0?s.push(f):e.push(f)}function l(u,d,A,m,y,p){let f=o(u,d,A,m,y,p);A.transmission>0?i.unshift(f):A.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||kA),i.length>1&&i.sort(d||sc),s.length>1&&s.sort(d||sc)}function h(){for(let u=t,d=n.length;u<d;u++){let A=n[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function GA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new rc,n.set(i,[o])):s>=r.length?(o=new rc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function NA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Lt};break;case"SpotLight":e={position:new D,direction:new D,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function PA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var qA=0;function OA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function YA(n){let t=new NA,e=PA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ae,o=new ae;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let A=0,m=0,y=0,p=0,f=0,I=0,M=0,g=0,b=0,w=0,T=0;c.sort(OA);for(let S=0,x=c.length;S<x;S++){let R=c[S],k=R.color,_=R.intensity,q=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*_,u+=k.g*_,d+=k.b*_;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],_);T++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[A]=Y,i.directionalShadowMap[A]=W,i.directionalShadowMatrix[A]=R.shadow.matrix,I++}i.directional[A]=O,A++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(k).multiplyScalar(_),O.distance=q,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[y]=O;let X=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,X.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[y]=X.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=W,g++}y++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(k).multiplyScalar(_),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=O,p++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let X=R.shadow,Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,M++}i.point[m]=O,m++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(_),O.groundColor.copy(R.groundColor).multiplyScalar(_),i.hemi[f]=O,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let B=i.hash;(B.directionalLength!==A||B.pointLength!==m||B.spotLength!==y||B.rectAreaLength!==p||B.hemiLength!==f||B.numDirectionalShadows!==I||B.numPointShadows!==M||B.numSpotShadows!==g||B.numSpotMaps!==b||B.numLightProbes!==T)&&(i.directional.length=A,i.spot.length=y,i.rectArea.length=p,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=g+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,B.directionalLength=A,B.pointLength=m,B.spotLength=y,B.rectAreaLength=p,B.hemiLength=f,B.numDirectionalShadows=I,B.numPointShadows=M,B.numSpotShadows=g,B.numSpotMaps=b,B.numLightProbes=T,i.version=qA++)}function l(c,h){let u=0,d=0,A=0,m=0,y=0,p=h.matrixWorldInverse;for(let f=0,I=c.length;f<I;f++){let M=c[f];if(M.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),u++}else if(M.isSpotLight){let g=i.spot[A];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),A++}else if(M.isRectAreaLight){let g=i.rectArea[m];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(M.width*.5,0,0),g.halfHeight.set(0,M.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let g=i.hemi[y];g.direction.setFromMatrixPosition(M.matrixWorld),g.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:i}}function oc(n){let t=new YA(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function QA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new oc(n),t.set(s,[a])):r>=o.length?(a=new oc(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ha=class extends ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HA=`uniform sampler2D shadow_pass;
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
}`;function WA(n,t,e){let i=new or,s=new Ut,r=new Ut,o=new he,a=new ha({depthPacking:Lh}),l=new ua,c={},h=e.maxTextureSize,u={[Di]:Be,[Be]:Di,[Ce]:Ce},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:zA,fragmentShader:HA}),A=d.clone();A.defines.HORIZONTAL_PASS=1;let m=new re;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let f=this.type;this.render=function(w,T,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Bi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let _=f!==Ai&&this.type===Ai,q=f===Ai&&this.type!==Ai;for(let W=0,O=w.length;W<O;W++){let X=w[W],Y=X.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let nt=Y.getFrameExtents();if(s.multiply(nt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,Y.mapSize.y=r.y)),Y.map===null||_===!0||q===!0){let xt=this.type!==Ai?{minFilter:ke,magFilter:ke}:{};Y.map!==null&&Y.map.dispose(),Y.map=new $e(s.x,s.y,xt),Y.map.texture.name=X.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let ct=Y.getViewportCount();for(let xt=0;xt<ct;xt++){let Vt=Y.getViewport(xt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(o),Y.updateMatrices(X,xt),i=Y.getFrustum(),g(T,B,Y.camera,X,this.type)}Y.isPointLightShadow!==!0&&this.type===Ai&&I(Y,B),Y.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(S,x,R)};function I(w,T){let B=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,A.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,A.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $e(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,B,d,y,null),A.uniforms.shadow_pass.value=w.mapPass.texture,A.uniforms.resolution.value=w.mapSize,A.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,B,A,y,null)}function M(w,T,B,S){let x=null,R=B.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=B.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=x.uuid,_=T.uuid,q=c[k];q===void 0&&(q={},c[k]=q);let W=q[_];W===void 0&&(W=x.clone(),q[_]=W,T.addEventListener("dispose",b)),x=W}if(x.visible=T.visible,x.wireframe=T.wireframe,S===Ai?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=n.properties.get(x);k.light=B}return x}function g(w,T,B,S,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Ai)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld);let _=t.update(w),q=w.material;if(Array.isArray(q)){let W=_.groups;for(let O=0,X=W.length;O<X;O++){let Y=W[O],nt=q[Y.materialIndex];if(nt&&nt.visible){let ct=M(w,nt,S,x);w.onBeforeShadow(n,w,T,B,_,ct,Y),n.renderBufferDirect(B,null,_,ct,w,Y),w.onAfterShadow(n,w,T,B,_,ct,Y)}}}else if(q.visible){let W=M(w,q,S,x);w.onBeforeShadow(n,w,T,B,_,W,null),n.renderBufferDirect(B,null,_,W,w,null),w.onAfterShadow(n,w,T,B,_,W,null)}}let k=w.children;for(let _=0,q=k.length;_<q;_++)g(k[_],T,B,S,x)}function b(w){w.target.removeEventListener("dispose",b);for(let B in c){let S=c[B],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var ZA={[Ao]:mo,[go]:yo,[Mo]:Eo,[bn]:xo,[mo]:Ao,[yo]:go,[Eo]:Mo,[xo]:bn};function JA(n,t){function e(){let U=!1,it=new he,Q=null,J=new he(0,0,0,0);return{setMask:function(lt){Q!==lt&&!U&&(n.colorMask(lt,lt,lt,lt),Q=lt)},setLocked:function(lt){U=lt},setClear:function(lt,ot,Tt,le,Me){Me===!0&&(lt*=le,ot*=le,Tt*=le),it.set(lt,ot,Tt,le),J.equals(it)===!1&&(n.clearColor(lt,ot,Tt,le),J.copy(it))},reset:function(){U=!1,Q=null,J.set(-1,0,0,0)}}}function i(){let U=!1,it=!1,Q=null,J=null,lt=null;return{setReversed:function(ot){if(it!==ot){let Tt=t.get("EXT_clip_control");it?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);let le=lt;lt=null,this.setClear(le)}it=ot},getReversed:function(){return it},setTest:function(ot){ot?st(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(ot){Q!==ot&&!U&&(n.depthMask(ot),Q=ot)},setFunc:function(ot){if(it&&(ot=ZA[ot]),J!==ot){switch(ot){case Ao:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case bn:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case xo:n.depthFunc(n.GEQUAL);break;case yo:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ot}},setLocked:function(ot){U=ot},setClear:function(ot){lt!==ot&&(it&&(ot=1-ot),n.clearDepth(ot),lt=ot)},reset:function(){U=!1,Q=null,J=null,lt=null,it=!1}}}function s(){let U=!1,it=null,Q=null,J=null,lt=null,ot=null,Tt=null,le=null,Me=null;return{setTest:function(Wt){U||(Wt?st(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Wt){it!==Wt&&!U&&(n.stencilMask(Wt),it=Wt)},setFunc:function(Wt,ze,li){(Q!==Wt||J!==ze||lt!==li)&&(n.stencilFunc(Wt,ze,li),Q=Wt,J=ze,lt=li)},setOp:function(Wt,ze,li){(ot!==Wt||Tt!==ze||le!==li)&&(n.stencilOp(Wt,ze,li),ot=Wt,Tt=ze,le=li)},setLocked:function(Wt){U=Wt},setClear:function(Wt){Me!==Wt&&(n.clearStencil(Wt),Me=Wt)},reset:function(){U=!1,it=null,Q=null,J=null,lt=null,ot=null,Tt=null,le=null,Me=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,A=[],m=null,y=!1,p=null,f=null,I=null,M=null,g=null,b=null,w=null,T=new Lt(0,0,0),B=0,S=!1,x=null,R=null,k=null,_=null,q=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=X>=2);let nt=null,ct={},xt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),Xt=new he().fromArray(xt),H=new he().fromArray(Vt);function tt(U,it,Q,J){let lt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(U,ot),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<Q;Tt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(it+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ot}let mt={};mt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(bn),kt(!1),Gt(cl),st(n.CULL_FACE),L(Bi);function st(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function It(U,it){return u[U]!==it?(n.bindFramebuffer(U,it),u[U]=it,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Ft(U,it){let Q=A,J=!1;if(U){Q=d.get(it),Q===void 0&&(Q=[],d.set(it,Q));let lt=U.textures;if(Q.length!==lt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Tt=lt.length;ot<Tt;ot++)Q[ot]=n.COLOR_ATTACHMENT0+ot;Q.length=lt.length,J=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,J=!0);J&&n.drawBuffers(Q)}function oe(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Pt={[Hi]:n.FUNC_ADD,[ah]:n.FUNC_SUBTRACT,[lh]:n.FUNC_REVERSE_SUBTRACT};Pt[ch]=n.MIN,Pt[hh]=n.MAX;let ce={[uh]:n.ZERO,[dh]:n.ONE,[fh]:n.SRC_COLOR,[fo]:n.SRC_ALPHA,[xh]:n.SRC_ALPHA_SATURATE,[gh]:n.DST_COLOR,[Ah]:n.DST_ALPHA,[ph]:n.ONE_MINUS_SRC_COLOR,[po]:n.ONE_MINUS_SRC_ALPHA,[Mh]:n.ONE_MINUS_DST_COLOR,[mh]:n.ONE_MINUS_DST_ALPHA,[yh]:n.CONSTANT_COLOR,[Eh]:n.ONE_MINUS_CONSTANT_COLOR,[Sh]:n.CONSTANT_ALPHA,[vh]:n.ONE_MINUS_CONSTANT_ALPHA};function L(U,it,Q,J,lt,ot,Tt,le,Me,Wt){if(U===Bi){y===!0&&(vt(n.BLEND),y=!1);return}if(y===!1&&(st(n.BLEND),y=!0),U!==oh){if(U!==p||Wt!==S){if((f!==Hi||g!==Hi)&&(n.blendEquation(n.FUNC_ADD),f=Hi,g=Hi),Wt)switch(U){case Cn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case De:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case De:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}I=null,M=null,b=null,w=null,T.set(0,0,0),B=0,p=U,S=Wt}return}lt=lt||it,ot=ot||Q,Tt=Tt||J,(it!==f||lt!==g)&&(n.blendEquationSeparate(Pt[it],Pt[lt]),f=it,g=lt),(Q!==I||J!==M||ot!==b||Tt!==w)&&(n.blendFuncSeparate(ce[Q],ce[J],ce[ot],ce[Tt]),I=Q,M=J,b=ot,w=Tt),(le.equals(T)===!1||Me!==B)&&(n.blendColor(le.r,le.g,le.b,Me),T.copy(le),B=Me),p=U,S=!1}function qe(U,it){U.side===Ce?vt(n.CULL_FACE):st(n.CULL_FACE);let Q=U.side===Be;it&&(Q=!Q),kt(Q),U.blending===Cn&&U.transparent===!1?L(Bi):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(U){x!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),x=U)}function Gt(U){U!==nh?(st(n.CULL_FACE),U!==R&&(U===cl?n.cullFace(n.BACK):U===sh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),R=U}function Et(U){U!==k&&(O&&n.lineWidth(U),k=U)}function te(U,it,Q){U?(st(n.POLYGON_OFFSET_FILL),(_!==it||q!==Q)&&(n.polygonOffset(it,Q),_=it,q=Q)):vt(n.POLYGON_OFFSET_FILL)}function yt(U){U?st(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+W-1),nt!==U&&(n.activeTexture(U),nt=U)}function E(U,it,Q){Q===void 0&&(nt===null?Q=n.TEXTURE0+W-1:Q=nt);let J=ct[Q];J===void 0&&(J={type:void 0,texture:void 0},ct[Q]=J),(J.type!==U||J.texture!==it)&&(nt!==Q&&(n.activeTexture(Q),nt=Q),n.bindTexture(U,it||mt[U]),J.type=U,J.texture=it)}function G(){let U=ct[nt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){Xt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Xt.copy(U))}function dt(U){H.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),H.copy(U))}function Nt(U,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let J=Q.get(U);J===void 0&&(J=n.getUniformBlockIndex(it,U.name),Q.set(U,J))}function Bt(U,it){let J=c.get(it).get(U);l.get(it)!==J&&(n.uniformBlockBinding(it,J,U.__bindingPointIndex),l.set(it,J))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,A=[],m=null,y=!1,p=null,f=null,I=null,M=null,g=null,b=null,w=null,T=new Lt(0,0,0),B=0,S=!1,x=null,R=null,k=null,_=null,q=null,Xt.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:vt,bindFramebuffer:It,drawBuffers:Ft,useProgram:oe,setBlending:L,setMaterial:qe,setFlipSided:kt,setCullFace:Gt,setLineWidth:Et,setPolygonOffset:te,setScissorTest:yt,activeTexture:C,bindTexture:E,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:ut,texImage3D:St,updateUBOMapping:Nt,uniformBlockBinding:Bt,texStorage2D:qt,texStorage3D:j,texSubImage2D:z,texSubImage3D:gt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:wt,viewport:dt,reset:jt}}function ac(n,t,e,i){let s=KA(i);switch(e){case Mc:return n*t;case yc:return n*t;case Ec:return n*t*2;case Sc:return n*t/s.components*s.byteLength;case Da:return n*t/s.components*s.byteLength;case vc:return n*t*2/s.components*s.byteLength;case Ua:return n*t*2/s.components*s.byteLength;case xc:return n*t*3/s.components*s.byteLength;case _e:return n*t*4/s.components*s.byteLength;case Va:return n*t*4/s.components*s.byteLength;case Hs:case Ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zs:case Js:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:case bo:return Math.max(n,16)*Math.max(t,8)/4;case Io:case Ro:return Math.max(n,8)*Math.max(t,8)/2;case Bo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ks:case Wo:case Zo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wc:case Jo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ko:case Xo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function KA(n){switch(n){case je:case Ac:return{byteLength:1,components:1};case os:case mc:case en:return{byteLength:2,components:1};case ba:case Ba:return{byteLength:2,components:4};case Ji:case Ra:case Xe:return{byteLength:4,components:1};case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function XA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u,d=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return A?new OffscreenCanvas(C,E):$s("canvas")}function y(C,E,G){let Z=1,K=yt(C);if((K.width>G||K.height>G)&&(Z=G/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let z=Math.floor(Z*K.width),gt=Math.floor(Z*K.height);u===void 0&&(u=m(z,gt));let rt=E?m(z,gt):u;return rt.width=z,rt.height=gt,rt.getContext("2d").drawImage(C,0,0,z,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+z+"x"+gt+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function p(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function I(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,G,Z,K=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let z=E;if(E===n.RED&&(G===n.FLOAT&&(z=n.R32F),G===n.HALF_FLOAT&&(z=n.R16F),G===n.UNSIGNED_BYTE&&(z=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(z=n.R8UI),G===n.UNSIGNED_SHORT&&(z=n.R16UI),G===n.UNSIGNED_INT&&(z=n.R32UI),G===n.BYTE&&(z=n.R8I),G===n.SHORT&&(z=n.R16I),G===n.INT&&(z=n.R32I)),E===n.RG&&(G===n.FLOAT&&(z=n.RG32F),G===n.HALF_FLOAT&&(z=n.RG16F),G===n.UNSIGNED_BYTE&&(z=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(z=n.RG8UI),G===n.UNSIGNED_SHORT&&(z=n.RG16UI),G===n.UNSIGNED_INT&&(z=n.RG32UI),G===n.BYTE&&(z=n.RG8I),G===n.SHORT&&(z=n.RG16I),G===n.INT&&(z=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(z=n.RGB16UI),G===n.UNSIGNED_INT&&(z=n.RGB32UI),G===n.BYTE&&(z=n.RGB8I),G===n.SHORT&&(z=n.RGB16I),G===n.INT&&(z=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),G===n.UNSIGNED_INT&&(z=n.RGBA32UI),G===n.BYTE&&(z=n.RGBA8I),G===n.SHORT&&(z=n.RGBA16I),G===n.INT&&(z=n.RGBA32I)),E===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),E===n.RGBA){let gt=K?Ar:Ot.getTransfer(Z);G===n.FLOAT&&(z=n.RGBA32F),G===n.HALF_FLOAT&&(z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(z=gt===Jt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function g(C,E){let G;return C?E===null||E===Ji||E===Un?G=n.DEPTH24_STENCIL8:E===Xe?G=n.DEPTH32F_STENCIL8:E===os&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ji||E===Un?G=n.DEPTH_COMPONENT24:E===Xe?G=n.DEPTH_COMPONENT32F:E===os&&(G=n.DEPTH_COMPONENT16),G}function b(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==Ee?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){let E=C.target;E.removeEventListener("dispose",w),B(E),E.isVideoTexture&&h.delete(E)}function T(C){let E=C.target;E.removeEventListener("dispose",T),x(E)}function B(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,Z=d.get(G);if(Z){let K=Z[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(C),Object.keys(Z).length===0&&d.delete(G)}i.remove(C)}function S(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,Z=d.get(G);delete Z[E.__cacheKey],o.memory.textures--}function x(C){let E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let K=0;K<E.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(E.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=C.textures;for(let Z=0,K=G.length;Z<K;Z++){let z=i.get(G[Z]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(C)}let R=0;function k(){R=0}function _(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function W(C,E){let G=i.get(C);if(C.isVideoTexture&&Et(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,C,E);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function O(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){H(G,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function X(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){H(G,C,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function Y(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){tt(G,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let nt={[wo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Co]:n.MIRRORED_REPEAT},ct={[ke]:n.NEAREST,[Vh]:n.NEAREST_MIPMAP_NEAREST,[Ss]:n.NEAREST_MIPMAP_LINEAR,[Ee]:n.LINEAR,[Gr]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},xt={[Gh]:n.NEVER,[Qh]:n.ALWAYS,[Nh]:n.LESS,[Cc]:n.LEQUAL,[Ph]:n.EQUAL,[Yh]:n.GEQUAL,[qh]:n.GREATER,[Oh]:n.NOTEQUAL};function Vt(C,E){if(E.type===Xe&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ee||E.magFilter===Gr||E.magFilter===Ss||E.magFilter===oi||E.minFilter===Ee||E.minFilter===Gr||E.minFilter===Ss||E.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ct[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ke||E.minFilter!==Ss&&E.minFilter!==oi||E.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));let Z=E.source,K=d.get(Z);K===void 0&&(K={},d.set(Z,K));let z=q(E);if(z!==C.__cacheKey){K[z]===void 0&&(K[z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),K[z].usedTimes++;let gt=K[C.__cacheKey];gt!==void 0&&(K[C.__cacheKey].usedTimes--,gt.usedTimes===0&&S(E)),C.__cacheKey=z,C.__webglTexture=K[z].texture}return G}function H(C,E,G){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);let K=Xt(C,E),z=E.source;e.bindTexture(Z,C.__webglTexture,n.TEXTURE0+G);let gt=i.get(z);if(z.version!==gt.__version||K===!0){e.activeTexture(n.TEXTURE0+G);let rt=Ot.getPrimaries(Ot.workingColorSpace),ht=E.colorSpace===bi?null:Ot.getPrimaries(E.colorSpace),qt=E.colorSpace===bi||rt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let j=y(E.image,!1,s.maxTextureSize);j=te(E,j);let ut=r.convert(E.format,E.colorSpace),St=r.convert(E.type),wt=M(E.internalFormat,ut,St,E.colorSpace,E.isVideoTexture);Vt(Z,E);let dt,Nt=E.mipmaps,Bt=E.isVideoTexture!==!0,jt=gt.__version===void 0||K===!0,U=z.dataReady,it=b(E,j);if(E.isDepthTexture)wt=g(E.format===Vn,E.type),jt&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,wt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,wt,j.width,j.height,0,ut,St,null));else if(E.isDataTexture)if(Nt.length>0){Bt&&jt&&e.texStorage2D(n.TEXTURE_2D,it,wt,Nt[0].width,Nt[0].height);for(let Q=0,J=Nt.length;Q<J;Q++)dt=Nt[Q],Bt?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(n.TEXTURE_2D,Q,wt,dt.width,dt.height,0,ut,St,dt.data);E.generateMipmaps=!1}else Bt?(jt&&e.texStorage2D(n.TEXTURE_2D,it,wt,j.width,j.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,ut,St,j.data)):e.texImage2D(n.TEXTURE_2D,0,wt,j.width,j.height,0,ut,St,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,wt,Nt[0].width,Nt[0].height,j.depth);for(let Q=0,J=Nt.length;Q<J;Q++)if(dt=Nt[Q],E.format!==_e)if(ut!==null)if(Bt){if(U)if(E.layerUpdates.size>0){let lt=ac(dt.width,dt.height,E.format,E.type);for(let ot of E.layerUpdates){let Tt=dt.data.subarray(ot*lt/dt.data.BYTES_PER_ELEMENT,(ot+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ot,dt.width,dt.height,1,ut,Tt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,j.depth,ut,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,wt,dt.width,dt.height,j.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,j.depth,ut,St,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,wt,dt.width,dt.height,j.depth,0,ut,St,dt.data)}else{Bt&&jt&&e.texStorage2D(n.TEXTURE_2D,it,wt,Nt[0].width,Nt[0].height);for(let Q=0,J=Nt.length;Q<J;Q++)dt=Nt[Q],E.format!==_e?ut!==null?Bt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(n.TEXTURE_2D,Q,wt,dt.width,dt.height,0,ut,St,dt.data)}else if(E.isDataArrayTexture)if(Bt){if(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,wt,j.width,j.height,j.depth),U)if(E.layerUpdates.size>0){let Q=ac(j.width,j.height,E.format,E.type);for(let J of E.layerUpdates){let lt=j.data.subarray(J*Q/j.data.BYTES_PER_ELEMENT,(J+1)*Q/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,j.width,j.height,1,ut,St,lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,j.width,j.height,j.depth,0,ut,St,j.data);else if(E.isData3DTexture)Bt?(jt&&e.texStorage3D(n.TEXTURE_3D,it,wt,j.width,j.height,j.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)):e.texImage3D(n.TEXTURE_3D,0,wt,j.width,j.height,j.depth,0,ut,St,j.data);else if(E.isFramebufferTexture){if(jt)if(Bt)e.texStorage2D(n.TEXTURE_2D,it,wt,j.width,j.height);else{let Q=j.width,J=j.height;for(let lt=0;lt<it;lt++)e.texImage2D(n.TEXTURE_2D,lt,wt,Q,J,0,ut,St,null),Q>>=1,J>>=1}}else if(Nt.length>0){if(Bt&&jt){let Q=yt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,it,wt,Q.width,Q.height)}for(let Q=0,J=Nt.length;Q<J;Q++)dt=Nt[Q],Bt?U&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,ut,St,dt):e.texImage2D(n.TEXTURE_2D,Q,wt,ut,St,dt);E.generateMipmaps=!1}else if(Bt){if(jt){let Q=yt(j);e.texStorage2D(n.TEXTURE_2D,it,wt,Q.width,Q.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,St,j)}else e.texImage2D(n.TEXTURE_2D,0,wt,ut,St,j);p(E)&&f(Z),gt.__version=z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function tt(C,E,G){if(E.image.length!==6)return;let Z=Xt(C,E),K=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let z=i.get(K);if(K.version!==z.__version||Z===!0){e.activeTexture(n.TEXTURE0+G);let gt=Ot.getPrimaries(Ot.workingColorSpace),rt=E.colorSpace===bi?null:Ot.getPrimaries(E.colorSpace),ht=E.colorSpace===bi||gt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let qt=E.isCompressedTexture||E.image[0].isCompressedTexture,j=E.image[0]&&E.image[0].isDataTexture,ut=[];for(let J=0;J<6;J++)!qt&&!j?ut[J]=y(E.image[J],!0,s.maxCubemapSize):ut[J]=j?E.image[J].image:E.image[J],ut[J]=te(E,ut[J]);let St=ut[0],wt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),Nt=M(E.internalFormat,wt,dt,E.colorSpace),Bt=E.isVideoTexture!==!0,jt=z.__version===void 0||Z===!0,U=K.dataReady,it=b(E,St);Vt(n.TEXTURE_CUBE_MAP,E);let Q;if(qt){Bt&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,it,Nt,St.width,St.height);for(let J=0;J<6;J++){Q=ut[J].mipmaps;for(let lt=0;lt<Q.length;lt++){let ot=Q[lt];E.format!==_e?wt!==null?Bt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,ot.width,ot.height,wt,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,Nt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,ot.width,ot.height,wt,dt,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,Nt,ot.width,ot.height,0,wt,dt,ot.data)}}}else{if(Q=E.mipmaps,Bt&&jt){Q.length>0&&it++;let J=yt(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,it,Nt,J.width,J.height)}for(let J=0;J<6;J++)if(j){Bt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut[J].width,ut[J].height,wt,dt,ut[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Nt,ut[J].width,ut[J].height,0,wt,dt,ut[J].data);for(let lt=0;lt<Q.length;lt++){let Tt=Q[lt].image[J].image;Bt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,Tt.width,Tt.height,wt,dt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,Nt,Tt.width,Tt.height,0,wt,dt,Tt.data)}}else{Bt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt,dt,ut[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Nt,wt,dt,ut[J]);for(let lt=0;lt<Q.length;lt++){let ot=Q[lt];Bt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,wt,dt,ot.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,Nt,wt,dt,ot.image[J])}}}p(E)&&f(n.TEXTURE_CUBE_MAP),z.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function mt(C,E,G,Z,K,z){let gt=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),ht=M(G.internalFormat,gt,rt,G.colorSpace),qt=i.get(E),j=i.get(G);if(j.__renderTarget=E,!qt.__hasExternalTextures){let ut=Math.max(1,E.width>>z),St=Math.max(1,E.height>>z);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,z,ht,ut,St,E.depth,0,gt,rt,null):e.texImage2D(K,z,ht,ut,St,0,gt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,K,j.__webglTexture,0,kt(E)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,K,j.__webglTexture,z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,z=g(E.stencilBuffer,K),gt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=kt(E);Gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,z,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{let Z=E.textures;for(let K=0;K<Z.length;K++){let z=Z[K],gt=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),ht=M(z.internalFormat,gt,rt,z.colorSpace),qt=kt(E);G&&Gt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,ht,E.width,E.height):Gt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,ht,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ht,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let K=Z.__webglTexture,z=kt(E);if(E.depthTexture.format===In)Gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(E.depthTexture.format===Vn)Gt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function It(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");vt(E.__webglFramebuffer,C)}else if(G){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),st(E.__webglDepthbuffer[Z],C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),st(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(C,E,G){let Z=i.get(C);E!==void 0&&mt(Z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&It(C)}function oe(C){let E=C.texture,G=i.get(C),Z=i.get(E);C.addEventListener("dispose",T);let K=C.textures,z=C.isWebGLCubeRenderTarget===!0,gt=K.length>1;if(gt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),z){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let ht=0;ht<E.mipmaps.length;ht++)G.__webglFramebuffer[rt][ht]=n.createFramebuffer()}else G.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)G.__webglFramebuffer[rt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let rt=0,ht=K.length;rt<ht;rt++){let qt=i.get(K[rt]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Gt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){let ht=K[rt];G.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);let qt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),ut=M(ht.internalFormat,qt,j,ht.colorSpace,C.isXRRenderTarget===!0),St=kt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,St,ut,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),st(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)mt(G.__webglFramebuffer[rt][ht],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else mt(G.__webglFramebuffer[rt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let rt=0,ht=K.length;rt<ht;rt++){let qt=K[rt],j=i.get(qt);e.bindTexture(n.TEXTURE_2D,j.__webglTexture),Vt(n.TEXTURE_2D,qt),mt(G.__webglFramebuffer,C,qt,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,0),p(qt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),Vt(rt,E),E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)mt(G.__webglFramebuffer[ht],C,E,n.COLOR_ATTACHMENT0,rt,ht);else mt(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,rt,0);p(E)&&f(rt),e.unbindTexture()}C.depthBuffer&&It(C)}function Pt(C){let E=C.textures;for(let G=0,Z=E.length;G<Z;G++){let K=E[G];if(p(K)){let z=I(C),gt=i.get(K).__webglTexture;e.bindTexture(z,gt),f(z),e.unbindTexture()}}}let ce=[],L=[];function qe(C){if(C.samples>0){if(Gt(C)===!1){let E=C.textures,G=C.width,Z=C.height,K=n.COLOR_BUFFER_BIT,z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(C),rt=E.length>1;if(rt)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let qt=i.get(E[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,K,n.NEAREST),l===!0&&(ce.length=0,L.length=0,ce.push(n.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ce.push(z),L.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let qt=i.get(E[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function kt(C){return Math.min(s.maxSamples,C.samples)}function Gt(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function te(C,E){let G=C.colorSpace,Z=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Gn&&G!==bi&&(Ot.getTransfer(G)===Jt?(Z!==_e||K!==je)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=Ft,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Gt}function jA(n,t){function e(i,s=bi){let r,o=Ot.getTransfer(s);if(i===je)return n.UNSIGNED_BYTE;if(i===ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ac)return n.BYTE;if(i===mc)return n.SHORT;if(i===os)return n.UNSIGNED_SHORT;if(i===Ra)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Xe)return n.FLOAT;if(i===en)return n.HALF_FLOAT;if(i===Mc)return n.ALPHA;if(i===xc)return n.RGB;if(i===_e)return n.RGBA;if(i===yc)return n.LUMINANCE;if(i===Ec)return n.LUMINANCE_ALPHA;if(i===In)return n.DEPTH_COMPONENT;if(i===Vn)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===Da)return n.RED_INTEGER;if(i===vc)return n.RG;if(i===Ua)return n.RG_INTEGER;if(i===Va)return n.RGBA_INTEGER;if(i===Hs||i===Ws||i===Zs||i===Js)if(o===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===To||i===Ro||i===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===Do||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===Do)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vo||i===Fo||i===Lo||i===_o||i===ko||i===Go||i===No||i===Po||i===qo||i===Oo||i===Yo||i===Qo||i===zo||i===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Po)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ks||i===Wo||i===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ks)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wc||i===Jo||i===Ko||i===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ks)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Un?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var da=class extends ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},$A={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),A=.02,m=.005;c.inputState.pinching&&d>A+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=A-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($A)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`,fa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ae,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zt({vertexShader:tm,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pa=class extends Ui{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,A=null,m=null,y=new fa,p=e.getContextAttributes(),f=null,I=null,M=[],g=[],b=new Ut,w=null,T=new ge;T.viewport=new he;let B=new ge;B.viewport=new he;let S=[T,B],x=new da,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=M[H];return tt===void 0&&(tt=new rs,M[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=M[H];return tt===void 0&&(tt=new rs,M[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=M[H];return tt===void 0&&(tt=new rs,M[H]=tt),tt.getHandSpace()};function _(H){let tt=g.indexOf(H.inputSource);if(tt===-1)return;let mt=M[tt];mt!==void 0&&(mt.update(H.inputSource,H.frame,c||o),mt.dispatchEvent({type:H.type,data:H.inputSource}))}function q(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",W);for(let H=0;H<M.length;H++){let tt=g[H];tt!==null&&(g[H]=null,M[H].disconnect(tt))}R=null,k=null,y.reset(),t.setRenderTarget(f),A=null,d=null,u=null,s=null,I=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:A},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",q),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),I=new $e(A.framebufferWidth,A.framebufferHeight,{format:_e,type:je,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,mt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?Vn:In,mt=p.stencil?Un:Ji);let vt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),I=new $e(d.textureWidth,d.textureHeight,{format:_e,type:je,depthTexture:new lr(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(H){for(let tt=0;tt<H.removed.length;tt++){let mt=H.removed[tt],st=g.indexOf(mt);st>=0&&(g[st]=null,M[st].disconnect(mt))}for(let tt=0;tt<H.added.length;tt++){let mt=H.added[tt],st=g.indexOf(mt);if(st===-1){for(let It=0;It<M.length;It++)if(It>=g.length){g.push(mt),st=It;break}else if(g[It]===null){g[It]=mt,st=It;break}if(st===-1)break}let vt=M[st];vt&&vt.connect(mt)}}let O=new D,X=new D;function Y(H,tt,mt){O.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(mt.matrixWorld);let st=O.distanceTo(X),vt=tt.projectionMatrix.elements,It=mt.projectionMatrix.elements,Ft=vt[14]/(vt[10]-1),oe=vt[14]/(vt[10]+1),Pt=(vt[9]+1)/vt[5],ce=(vt[9]-1)/vt[5],L=(vt[8]-1)/vt[0],qe=(It[8]+1)/It[0],kt=Ft*L,Gt=Ft*qe,Et=st/(-L+qe),te=Et*-L;if(tt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(te),H.translateZ(Et),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),vt[10]===-1)H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let yt=Ft+Et,C=oe+Et,E=kt-te,G=Gt+(st-te),Z=Pt*oe/C*yt,K=ce*oe/C*yt;H.projectionMatrix.makePerspective(E,G,Z,K,yt,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function nt(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let tt=H.near,mt=H.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(mt=y.depthFar)),x.near=B.near=T.near=tt,x.far=B.far=T.far=mt,(R!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,k=x.far),T.layers.mask=H.layers.mask|2,B.layers.mask=H.layers.mask|4,x.layers.mask=T.layers.mask|B.layers.mask;let st=H.parent,vt=x.cameras;nt(x,st);for(let It=0;It<vt.length;It++)nt(vt[It],st);vt.length===2?Y(x,T,B):x.projectionMatrix.copy(T.projectionMatrix),ct(H,x,st)};function ct(H,tt,mt){mt===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy(mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=as*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&A===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=H)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let xt=null;function Vt(H,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let mt=h.views;A!==null&&(t.setRenderTargetFramebuffer(I,A.framebuffer),t.setRenderTarget(I));let st=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let It=0;It<mt.length;It++){let Ft=mt[It],oe=null;if(A!==null)oe=A.getViewport(Ft);else{let ce=u.getViewSubImage(d,Ft);oe=ce.viewport,It===0&&(t.setRenderTargetTextures(I,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(I))}let Pt=S[It];Pt===void 0&&(Pt=new ge,Pt.layers.enable(It),Pt.viewport=new he,S[It]=Pt),Pt.matrix.fromArray(Ft.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ft.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(oe.x,oe.y,oe.width,oe.height),It===0&&(x.matrix.copy(Pt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(Pt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let It=u.getDepthInformation(mt[0]);It&&It.isValid&&It.texture&&y.init(t,It,s.renderState)}}for(let mt=0;mt<M.length;mt++){let st=g[mt],vt=M[mt];st!==null&&vt!==void 0&&vt.update(st,tt,c||o)}xt&&xt(H,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Xt=new Bc;Xt.setAnimationLoop(Vt),this.setAnimationLoop=function(H){xt=H},this.dispose=function(){}}},Qi=new Mi,im=new ae;function nm(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,bc(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,I,M,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&A(p,f,g)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,I,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Be&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Be&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let I=t.get(f),M=I.envMap,g=I.envMapRotation;M&&(p.envMap.value=M,Qi.copy(g),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(Qi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,I,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*I,p.scale.value=M*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function A(p,f,I){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let I=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sm(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,M){let g=M.program;i.uniformBlockBinding(I,g)}function c(I,M){let g=s[I.id];g===void 0&&(m(I),g=h(I),s[I.id]=g,I.addEventListener("dispose",p));let b=M.program;i.updateUBOMapping(I,b);let w=t.render.frame;r[I.id]!==w&&(d(I),r[I.id]=w)}function h(I){let M=u();I.__bindingPointIndex=M;let g=n.createBuffer(),b=I.__size,w=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,g),g}function u(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(I){let M=s[I.id],g=I.uniforms,b=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,T=g.length;w<T;w++){let B=Array.isArray(g[w])?g[w]:[g[w]];for(let S=0,x=B.length;S<x;S++){let R=B[S];if(A(R,w,S,b)===!0){let k=R.__offset,_=Array.isArray(R.value)?R.value:[R.value],q=0;for(let W=0;W<_.length;W++){let O=_[W],X=y(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,k+q,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function A(I,M,g,b){let w=I.value,T=M+"_"+g;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let B=b[T];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return b[T]=w,!0}else if(B.equals(w)===!1)return B.copy(w),!0}return!1}function m(I){let M=I.uniforms,g=0,b=16;for(let T=0,B=M.length;T<B;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,R=S.length;x<R;x++){let k=S[x],_=Array.isArray(k.value)?k.value:[k.value];for(let q=0,W=_.length;q<W;q++){let O=_[q],X=y(O),Y=g%b,nt=Y%X.boundary,ct=Y+nt;g+=nt,ct!==0&&b-ct<X.storage&&(g+=b-ct),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=X.storage}}}let w=g%b;return w>0&&(g+=b-w),I.__size=g,I.__cache={},this}function y(I){let M={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(M.boundary=4,M.storage=4):I.isVector2?(M.boundary=8,M.storage=8):I.isVector3||I.isColor?(M.boundary=16,M.storage=12):I.isVector4?(M.boundary=16,M.storage=16):I.isMatrix3?(M.boundary=48,M.storage=48):I.isMatrix4?(M.boundary=64,M.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),M}function p(I){let M=I.target;M.removeEventListener("dispose",p);let g=o.indexOf(M.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let I in s)n.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var cr=class{constructor(t={}){let{canvas:e=au(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;let m=new Uint32Array(4),y=new Int32Array(4),p=null,f=null,I=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=ai,this.toneMappingExposure=1;let g=this,b=!1,w=0,T=0,B=null,S=-1,x=null,R=new he,k=new he,_=null,q=new Lt(0),W=0,O=e.width,X=e.height,Y=1,nt=null,ct=null,xt=new he(0,0,O,X),Vt=new he(0,0,O,X),Xt=!1,H=new or,tt=!1,mt=!1,st=new ae,vt=new ae,It=new D,Ft=new he,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function ce(){return B===null?Y:1}let L=i;function qe(v,V){return e.getContext(v,V)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),L===null){let V="webgl2";if(L=qe(V,v),L===null)throw qe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let kt,Gt,Et,te,yt,C,E,G,Z,K,z,gt,rt,ht,qt,j,ut,St,wt,dt,Nt,Bt,jt,U;function it(){kt=new yp(L),kt.init(),Bt=new jA(L,kt),Gt=new pp(L,kt,t,Bt),Et=new JA(L,kt),Gt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),te=new vp(L),yt=new _A,C=new XA(L,kt,Et,yt,Gt,Bt,te),E=new mp(g),G=new xp(g),Z=new bu(L),jt=new dp(L,Z),K=new Ep(L,Z,te,jt),z=new Cp(L,K,Z,te),wt=new wp(L,Gt,C),j=new Ap(yt),gt=new LA(g,E,G,kt,Gt,jt,j),rt=new nm(g,yt),ht=new GA,qt=new QA(kt),St=new up(g,E,G,Et,z,A,l),ut=new WA(g,z,Gt),U=new sm(L,te,Gt,Et),dt=new fp(L,kt,te),Nt=new Sp(L,kt,te),te.programs=gt.programs,g.capabilities=Gt,g.extensions=kt,g.properties=yt,g.renderLists=ht,g.shadowMap=ut,g.state=Et,g.info=te}it();let Q=new pa(g,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(v){v!==void 0&&(Y=v,this.setSize(O,X,!1))},this.getSize=function(v){return v.set(O,X)},this.setSize=function(v,V,N=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=v,X=V,e.width=Math.floor(v*Y),e.height=Math.floor(V*Y),N===!0&&(e.style.width=v+"px",e.style.height=V+"px"),this.setViewport(0,0,v,V)},this.getDrawingBufferSize=function(v){return v.set(O*Y,X*Y).floor()},this.setDrawingBufferSize=function(v,V,N){O=v,X=V,Y=N,e.width=Math.floor(v*N),e.height=Math.floor(V*N),this.setViewport(0,0,v,V)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(xt)},this.setViewport=function(v,V,N,P){v.isVector4?xt.set(v.x,v.y,v.z,v.w):xt.set(v,V,N,P),Et.viewport(R.copy(xt).multiplyScalar(Y).round())},this.getScissor=function(v){return v.copy(Vt)},this.setScissor=function(v,V,N,P){v.isVector4?Vt.set(v.x,v.y,v.z,v.w):Vt.set(v,V,N,P),Et.scissor(k.copy(Vt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(v){Et.setScissorTest(Xt=v)},this.setOpaqueSort=function(v){nt=v},this.setTransparentSort=function(v){ct=v},this.getClearColor=function(v){return v.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(v=!0,V=!0,N=!0){let P=0;if(v){let F=!1;if(B!==null){let $=B.texture.format;F=$===Va||$===Ua||$===Da}if(F){let $=B.texture.type,at=$===je||$===Ji||$===os||$===Un||$===ba||$===Ba,ft=St.getClearColor(),pt=St.getClearAlpha(),Ct=ft.r,Rt=ft.g,At=ft.b;at?(m[0]=Ct,m[1]=Rt,m[2]=At,m[3]=pt,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=Ct,y[1]=Rt,y[2]=At,y[3]=pt,L.clearBufferiv(L.COLOR,0,y))}else P|=L.COLOR_BUFFER_BIT}V&&(P|=L.DEPTH_BUFFER_BIT),N&&(P|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ht.dispose(),qt.dispose(),yt.dispose(),E.dispose(),G.dispose(),z.dispose(),jt.dispose(),U.dispose(),gt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",el),Q.removeEventListener("sessionend",il),Gi.stop()};function J(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let v=te.autoReset,V=ut.enabled,N=ut.autoUpdate,P=ut.needsUpdate,F=ut.type;it(),te.autoReset=v,ut.enabled=V,ut.autoUpdate=N,ut.needsUpdate=P,ut.type=F}function ot(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Tt(v){let V=v.target;V.removeEventListener("dispose",Tt),le(V)}function le(v){Me(v),yt.remove(v)}function Me(v){let V=yt.get(v).programs;V!==void 0&&(V.forEach(function(N){gt.releaseProgram(N)}),v.isShaderMaterial&&gt.releaseShaderCache(v))}this.renderBufferDirect=function(v,V,N,P,F,$){V===null&&(V=oe);let at=F.isMesh&&F.matrixWorld.determinant()<0,ft=th(v,V,N,P,F);Et.setMaterial(P,at);let pt=N.index,Ct=1;if(P.wireframe===!0){if(pt=K.getWireframeAttribute(N),pt===void 0)return;Ct=2}let Rt=N.drawRange,At=N.attributes.position,Yt=Rt.start*Ct,$t=(Rt.start+Rt.count)*Ct;$!==null&&(Yt=Math.max(Yt,$.start*Ct),$t=Math.min($t,($.start+$.count)*Ct)),pt!==null?(Yt=Math.max(Yt,0),$t=Math.min($t,pt.count)):At!=null&&(Yt=Math.max(Yt,0),$t=Math.min($t,At.count));let ee=$t-Yt;if(ee<0||ee===1/0)return;jt.setup(F,P,ft,N,pt);let Re,zt=dt;if(pt!==null&&(Re=Z.get(pt),zt=Nt,zt.setIndex(Re)),F.isMesh)P.wireframe===!0?(Et.setLineWidth(P.wireframeLinewidth*ce()),zt.setMode(L.LINES)):zt.setMode(L.TRIANGLES);else if(F.isLine){let Mt=P.linewidth;Mt===void 0&&(Mt=1),Et.setLineWidth(Mt*ce()),F.isLineSegments?zt.setMode(L.LINES):F.isLineLoop?zt.setMode(L.LINE_LOOP):zt.setMode(L.LINE_STRIP)}else F.isPoints?zt.setMode(L.POINTS):F.isSprite&&zt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Mt=F._multiDrawStarts,ci=F._multiDrawCounts,Ht=F._multiDrawCount,He=pt?Z.get(pt).bytesPerElement:1,ln=yt.get(P).currentProgram.getUniforms();for(let Ve=0;Ve<Ht;Ve++)ln.setValue(L,"_gl_DrawID",Ve),zt.render(Mt[Ve]/He,ci[Ve])}else if(F.isInstancedMesh)zt.renderInstances(Yt,ee,F.count);else if(N.isInstancedBufferGeometry){let Mt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,ci=Math.min(N.instanceCount,Mt);zt.renderInstances(Yt,ee,ci)}else zt.render(Yt,ee)};function Wt(v,V,N){v.transparent===!0&&v.side===Ce&&v.forceSinglePass===!1?(v.side=Be,v.needsUpdate=!0,Es(v,V,N),v.side=Di,v.needsUpdate=!0,Es(v,V,N),v.side=Ce):Es(v,V,N)}this.compile=function(v,V,N=null){N===null&&(N=v),f=qt.get(N),f.init(V),M.push(f),N.traverseVisible(function(F){F.isLight&&F.layers.test(V.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),v!==N&&v.traverseVisible(function(F){F.isLight&&F.layers.test(V.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let P=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let $=F.material;if($)if(Array.isArray($))for(let at=0;at<$.length;at++){let ft=$[at];Wt(ft,N,F),P.add(ft)}else Wt($,N,F),P.add($)}),M.pop(),f=null,P},this.compileAsync=function(v,V,N=null){let P=this.compile(v,V,N);return new Promise(F=>{function $(){if(P.forEach(function(at){yt.get(at).currentProgram.isReady()&&P.delete(at)}),P.size===0){F(v);return}setTimeout($,10)}kt.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let ze=null;function li(v){ze&&ze(v)}function el(){Gi.stop()}function il(){Gi.start()}let Gi=new Bc;Gi.setAnimationLoop(li),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(v){ze=v,Q.setAnimationLoop(v),v===null?Gi.stop():Gi.start()},Q.addEventListener("sessionstart",el),Q.addEventListener("sessionend",il),this.render=function(v,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),v.isScene===!0&&v.onBeforeRender(g,v,V,B),f=qt.get(v,M.length),f.init(V),M.push(f),vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H.setFromProjectionMatrix(vt),mt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,mt),p=ht.get(v,I.length),p.init(),I.push(p),Q.enabled===!0&&Q.isPresenting===!0){let $=g.xr.getDepthSensingMesh();$!==null&&kr($,V,-1/0,g.sortObjects)}kr(v,V,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(nt,ct),Pt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Pt&&St.addToRenderList(p,v),this.info.render.frame++,tt===!0&&j.beginShadows();let N=f.state.shadowsArray;ut.render(N,v,V),tt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=p.opaque,F=p.transmissive;if(f.setupLights(),V.isArrayCamera){let $=V.cameras;if(F.length>0)for(let at=0,ft=$.length;at<ft;at++){let pt=$[at];sl(P,F,v,pt)}Pt&&St.render(v);for(let at=0,ft=$.length;at<ft;at++){let pt=$[at];nl(p,v,pt,pt.viewport)}}else F.length>0&&sl(P,F,v,V),Pt&&St.render(v),nl(p,v,V);B!==null&&(C.updateMultisampleRenderTarget(B),C.updateRenderTargetMipmap(B)),v.isScene===!0&&v.onAfterRender(g,v,V),jt.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(f=M[M.length-1],tt===!0&&j.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,I.pop(),I.length>0?p=I[I.length-1]:p=null};function kr(v,V,N,P){if(v.visible===!1)return;if(v.layers.test(V.layers)){if(v.isGroup)N=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(V);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||H.intersectsSprite(v)){P&&Ft.setFromMatrixPosition(v.matrixWorld).applyMatrix4(vt);let at=z.update(v),ft=v.material;ft.visible&&p.push(v,at,ft,N,Ft.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||H.intersectsObject(v))){let at=z.update(v),ft=v.material;if(P&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ft.copy(v.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ft.copy(at.boundingSphere.center)),Ft.applyMatrix4(v.matrixWorld).applyMatrix4(vt)),Array.isArray(ft)){let pt=at.groups;for(let Ct=0,Rt=pt.length;Ct<Rt;Ct++){let At=pt[Ct],Yt=ft[At.materialIndex];Yt&&Yt.visible&&p.push(v,at,Yt,N,Ft.z,At)}}else ft.visible&&p.push(v,at,ft,N,Ft.z,null)}}let $=v.children;for(let at=0,ft=$.length;at<ft;at++)kr($[at],V,N,P)}function nl(v,V,N,P){let F=v.opaque,$=v.transmissive,at=v.transparent;f.setupLightsView(N),tt===!0&&j.setGlobalState(g.clippingPlanes,N),P&&Et.viewport(R.copy(P)),F.length>0&&ys(F,V,N),$.length>0&&ys($,V,N),at.length>0&&ys(at,V,N),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function sl(v,V,N,P){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[P.id]===void 0&&(f.state.transmissionRenderTarget[P.id]=new $e(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?en:je,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let $=f.state.transmissionRenderTarget[P.id],at=P.viewport||R;$.setSize(at.z,at.w);let ft=g.getRenderTarget();g.setRenderTarget($),g.getClearColor(q),W=g.getClearAlpha(),W<1&&g.setClearColor(16777215,.5),g.clear(),Pt&&St.render(N);let pt=g.toneMapping;g.toneMapping=ai;let Ct=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),f.setupLightsView(P),tt===!0&&j.setGlobalState(g.clippingPlanes,P),ys(v,N,P),C.updateMultisampleRenderTarget($),C.updateRenderTargetMipmap($),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let At=0,Yt=V.length;At<Yt;At++){let $t=V[At],ee=$t.object,Re=$t.geometry,zt=$t.material,Mt=$t.group;if(zt.side===Ce&&ee.layers.test(P.layers)){let ci=zt.side;zt.side=Be,zt.needsUpdate=!0,rl(ee,N,P,Re,zt,Mt),zt.side=ci,zt.needsUpdate=!0,Rt=!0}}Rt===!0&&(C.updateMultisampleRenderTarget($),C.updateRenderTargetMipmap($))}g.setRenderTarget(ft),g.setClearColor(q,W),Ct!==void 0&&(P.viewport=Ct),g.toneMapping=pt}function ys(v,V,N){let P=V.isScene===!0?V.overrideMaterial:null;for(let F=0,$=v.length;F<$;F++){let at=v[F],ft=at.object,pt=at.geometry,Ct=P===null?at.material:P,Rt=at.group;ft.layers.test(N.layers)&&rl(ft,V,N,pt,Ct,Rt)}}function rl(v,V,N,P,F,$){v.onBeforeRender(g,V,N,P,F,$),v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(g,V,N,P,v,$),F.transparent===!0&&F.side===Ce&&F.forceSinglePass===!1?(F.side=Be,F.needsUpdate=!0,g.renderBufferDirect(N,V,P,F,v,$),F.side=Di,F.needsUpdate=!0,g.renderBufferDirect(N,V,P,F,v,$),F.side=Ce):g.renderBufferDirect(N,V,P,F,v,$),v.onAfterRender(g,V,N,P,F,$)}function Es(v,V,N){V.isScene!==!0&&(V=oe);let P=yt.get(v),F=f.state.lights,$=f.state.shadowsArray,at=F.state.version,ft=gt.getParameters(v,F.state,$,V,N),pt=gt.getProgramCacheKey(ft),Ct=P.programs;P.environment=v.isMeshStandardMaterial?V.environment:null,P.fog=V.fog,P.envMap=(v.isMeshStandardMaterial?G:E).get(v.envMap||P.environment),P.envMapRotation=P.environment!==null&&v.envMap===null?V.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",Tt),Ct=new Map,P.programs=Ct);let Rt=Ct.get(pt);if(Rt!==void 0){if(P.currentProgram===Rt&&P.lightsStateVersion===at)return al(v,ft),Rt}else ft.uniforms=gt.getUniforms(v),v.onBeforeCompile(ft,g),Rt=gt.acquireProgram(ft,pt),Ct.set(pt,Rt),P.uniforms=ft.uniforms;let At=P.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=j.uniform),al(v,ft),P.needsLights=ih(v),P.lightsStateVersion=at,P.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),P.currentProgram=Rt,P.uniformsList=null,Rt}function ol(v){if(v.uniformsList===null){let V=v.currentProgram.getUniforms();v.uniformsList=Rn.seqWithValue(V.seq,v.uniforms)}return v.uniformsList}function al(v,V){let N=yt.get(v);N.outputColorSpace=V.outputColorSpace,N.batching=V.batching,N.batchingColor=V.batchingColor,N.instancing=V.instancing,N.instancingColor=V.instancingColor,N.instancingMorph=V.instancingMorph,N.skinning=V.skinning,N.morphTargets=V.morphTargets,N.morphNormals=V.morphNormals,N.morphColors=V.morphColors,N.morphTargetsCount=V.morphTargetsCount,N.numClippingPlanes=V.numClippingPlanes,N.numIntersection=V.numClipIntersection,N.vertexAlphas=V.vertexAlphas,N.vertexTangents=V.vertexTangents,N.toneMapping=V.toneMapping}function th(v,V,N,P,F){V.isScene!==!0&&(V=oe),C.resetTextureUnits();let $=V.fog,at=P.isMeshStandardMaterial?V.environment:null,ft=B===null?g.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Gn,pt=(P.isMeshStandardMaterial?G:E).get(P.envMap||at),Ct=P.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Rt=!!N.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),At=!!N.morphAttributes.position,Yt=!!N.morphAttributes.normal,$t=!!N.morphAttributes.color,ee=ai;P.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ee=g.toneMapping);let Re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,zt=Re!==void 0?Re.length:0,Mt=yt.get(P),ci=f.state.lights;if(tt===!0&&(mt===!0||v!==x)){let Oe=v===x&&P.id===S;j.setState(P,v,Oe)}let Ht=!1;P.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==ci.state.version||Mt.outputColorSpace!==ft||F.isBatchedMesh&&Mt.batching===!1||!F.isBatchedMesh&&Mt.batching===!0||F.isBatchedMesh&&Mt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Mt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Mt.instancing===!1||!F.isInstancedMesh&&Mt.instancing===!0||F.isSkinnedMesh&&Mt.skinning===!1||!F.isSkinnedMesh&&Mt.skinning===!0||F.isInstancedMesh&&Mt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Mt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Mt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Mt.instancingMorph===!1&&F.morphTexture!==null||Mt.envMap!==pt||P.fog===!0&&Mt.fog!==$||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==j.numPlanes||Mt.numIntersection!==j.numIntersection)||Mt.vertexAlphas!==Ct||Mt.vertexTangents!==Rt||Mt.morphTargets!==At||Mt.morphNormals!==Yt||Mt.morphColors!==$t||Mt.toneMapping!==ee||Mt.morphTargetsCount!==zt)&&(Ht=!0):(Ht=!0,Mt.__version=P.version);let He=Mt.currentProgram;Ht===!0&&(He=Es(P,V,F));let ln=!1,Ve=!1,Jn=!1,ie=He.getUniforms(),ni=Mt.uniforms;if(Et.useProgram(He.program)&&(ln=!0,Ve=!0,Jn=!0),P.id!==S&&(S=P.id,Ve=!0),ln||x!==v){Et.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),cu(st),hu(st),ie.setValue(L,"projectionMatrix",st)):ie.setValue(L,"projectionMatrix",v.projectionMatrix),ie.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ei=ie.map.cameraPosition;Ei!==void 0&&Ei.setValue(L,It.setFromMatrixPosition(v.matrixWorld)),Gt.logarithmicDepthBuffer&&ie.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&ie.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),x!==v&&(x=v,Ve=!0,Jn=!0)}if(F.isSkinnedMesh){ie.setOptional(L,F,"bindMatrix"),ie.setOptional(L,F,"bindMatrixInverse");let Oe=F.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ie.setValue(L,"boneTexture",Oe.boneTexture,C))}F.isBatchedMesh&&(ie.setOptional(L,F,"batchingTexture"),ie.setValue(L,"batchingTexture",F._matricesTexture,C),ie.setOptional(L,F,"batchingIdTexture"),ie.setValue(L,"batchingIdTexture",F._indirectTexture,C),ie.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&ie.setValue(L,"batchingColorTexture",F._colorsTexture,C));let Kn=N.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&wt.update(F,N,He),(Ve||Mt.receiveShadow!==F.receiveShadow)&&(Mt.receiveShadow=F.receiveShadow,ie.setValue(L,"receiveShadow",F.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(ni.envMap.value=pt,ni.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&V.environment!==null&&(ni.envMapIntensity.value=V.environmentIntensity),Ve&&(ie.setValue(L,"toneMappingExposure",g.toneMappingExposure),Mt.needsLights&&eh(ni,Jn),$&&P.fog===!0&&rt.refreshFogUniforms(ni,$),rt.refreshMaterialUniforms(ni,P,Y,X,f.state.transmissionRenderTarget[v.id]),Rn.upload(L,ol(Mt),ni,C)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Rn.upload(L,ol(Mt),ni,C),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&ie.setValue(L,"center",F.center),ie.setValue(L,"modelViewMatrix",F.modelViewMatrix),ie.setValue(L,"normalMatrix",F.normalMatrix),ie.setValue(L,"modelMatrix",F.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let Oe=P.uniformsGroups;for(let Ei=0,Si=Oe.length;Ei<Si;Ei++){let ll=Oe[Ei];U.update(ll,He),U.bind(ll,He)}}return He}function eh(v,V){v.ambientLightColor.needsUpdate=V,v.lightProbe.needsUpdate=V,v.directionalLights.needsUpdate=V,v.directionalLightShadows.needsUpdate=V,v.pointLights.needsUpdate=V,v.pointLightShadows.needsUpdate=V,v.spotLights.needsUpdate=V,v.spotLightShadows.needsUpdate=V,v.rectAreaLights.needsUpdate=V,v.hemisphereLights.needsUpdate=V}function ih(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(v,V,N){yt.get(v.texture).__webglTexture=V,yt.get(v.depthTexture).__webglTexture=N;let P=yt.get(v);P.__hasExternalTextures=!0,P.__autoAllocateDepthBuffer=N===void 0,P.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,V){let N=yt.get(v);N.__webglFramebuffer=V,N.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(v,V=0,N=0){B=v,w=V,T=N;let P=!0,F=null,$=!1,at=!1;if(v){let pt=yt.get(v);if(pt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),P=!1;else if(pt.__webglFramebuffer===void 0)C.setupRenderTarget(v);else if(pt.__hasExternalTextures)C.rebindTextures(v,yt.get(v.texture).__webglTexture,yt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let At=v.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&yt.has(At)&&(v.width!==At.image.width||v.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(v)}}let Ct=v.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(at=!0);let Rt=yt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[V])?F=Rt[V][N]:F=Rt[V],$=!0):v.samples>0&&C.useMultisampledRTT(v)===!1?F=yt.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?F=Rt[N]:F=Rt,R.copy(v.viewport),k.copy(v.scissor),_=v.scissorTest}else R.copy(xt).multiplyScalar(Y).floor(),k.copy(Vt).multiplyScalar(Y).floor(),_=Xt;if(Et.bindFramebuffer(L.FRAMEBUFFER,F)&&P&&Et.drawBuffers(v,F),Et.viewport(R),Et.scissor(k),Et.setScissorTest(_),$){let pt=yt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,pt.__webglTexture,N)}else if(at){let pt=yt.get(v.texture),Ct=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.__webglTexture,N||0,Ct)}S=-1},this.readRenderTargetPixels=function(v,V,N,P,F,$,at){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=yt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){Et.bindFramebuffer(L.FRAMEBUFFER,ft);try{let pt=v.texture,Ct=pt.format,Rt=pt.type;if(!Gt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=v.width-P&&N>=0&&N<=v.height-F&&L.readPixels(V,N,P,F,Bt.convert(Ct),Bt.convert(Rt),$)}finally{let pt=B!==null?yt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(v,V,N,P,F,$,at){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=yt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){let pt=v.texture,Ct=pt.format,Rt=pt.type;if(!Gt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=v.width-P&&N>=0&&N<=v.height-F){Et.bindFramebuffer(L.FRAMEBUFFER,ft);let At=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.bufferData(L.PIXEL_PACK_BUFFER,$.byteLength,L.STREAM_READ),L.readPixels(V,N,P,F,Bt.convert(Ct),Bt.convert(Rt),0);let Yt=B!==null?yt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,Yt);let $t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lu(L,$t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,$),L.deleteBuffer(At),L.deleteSync($t),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,V=null,N=0){v.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,v=arguments[1]);let P=Math.pow(2,-N),F=Math.floor(v.image.width*P),$=Math.floor(v.image.height*P),at=V!==null?V.x:0,ft=V!==null?V.y:0;C.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,N,0,0,at,ft,F,$),Et.unbindTexture()},this.copyTextureToTexture=function(v,V,N=null,P=null,F=0){v.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1],V=arguments[2],F=arguments[3]||0,N=null);let $,at,ft,pt,Ct,Rt,At,Yt,$t,ee=v.isCompressedTexture?v.mipmaps[F]:v.image;N!==null?($=N.max.x-N.min.x,at=N.max.y-N.min.y,ft=N.isBox3?N.max.z-N.min.z:1,pt=N.min.x,Ct=N.min.y,Rt=N.isBox3?N.min.z:0):($=ee.width,at=ee.height,ft=ee.depth||1,pt=0,Ct=0,Rt=0),P!==null?(At=P.x,Yt=P.y,$t=P.z):(At=0,Yt=0,$t=0);let Re=Bt.convert(V.format),zt=Bt.convert(V.type),Mt;V.isData3DTexture?(C.setTexture3D(V,0),Mt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(C.setTexture2DArray(V,0),Mt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(V,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let ci=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),He=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),Ve=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ct),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rt);let Jn=v.isDataArrayTexture||v.isData3DTexture,ie=V.isDataArrayTexture||V.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let ni=yt.get(v),Kn=yt.get(V),Oe=yt.get(ni.__renderTarget),Ei=yt.get(Kn.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Oe.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Si=0;Si<ft;Si++)Jn&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(v).__webglTexture,F,Rt+Si),v.isDepthTexture?(ie&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(V).__webglTexture,F,$t+Si),L.blitFramebuffer(pt,Ct,$,at,At,Yt,$,at,L.DEPTH_BUFFER_BIT,L.NEAREST)):ie?L.copyTexSubImage3D(Mt,F,At,Yt,$t+Si,pt,Ct,$,at):L.copyTexSubImage2D(Mt,F,At,Yt,$t+Si,pt,Ct,$,at);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ie?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Mt,F,At,Yt,$t,$,at,ft,Re,zt,ee.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,F,At,Yt,$t,$,at,ft,Re,ee.data):L.texSubImage3D(Mt,F,At,Yt,$t,$,at,ft,Re,zt,ee):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,At,Yt,$,at,Re,zt,ee.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,At,Yt,ee.width,ee.height,Re,ee.data):L.texSubImage2D(L.TEXTURE_2D,F,At,Yt,$,at,Re,zt,ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,ci),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve),F===0&&V.generateMipmaps&&L.generateMipmap(Mt),Et.unbindTexture()},this.copyTextureToTexture3D=function(v,V,N=null,P=null,F=0){return v.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,P=arguments[1]||null,v=arguments[2],V=arguments[3],F=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,V,N,P,F)},this.initRenderTarget=function(v){yt.get(v).__webglFramebuffer===void 0&&C.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?C.setTextureCube(v,0):v.isData3DTexture?C.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?C.setTexture2DArray(v,0):C.setTexture2D(v,0),Et.unbindTexture()},this.resetState=function(){w=0,T=0,B=null,Et.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ot._getUnpackColorSpace()}};var Li=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hr=class extends Ae{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ke,h=ke,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends ji{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lc=new ae,ma=new Xi,Ys=new Fn,Qs=new D,Qe=class extends Ue{constructor(t=new re,e=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(s),Ys.radius+=r,t.ray.intersectsSphere(Ys)===!1)return;lc.copy(s).invert(),ma.copy(t.ray).applyMatrix4(lc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let m=d,y=A;m<y;m++){let p=c.getX(m);Qs.fromBufferAttribute(u,p),cc(Qs,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let m=d,y=A;m<y;m++)Qs.fromBufferAttribute(u,m),cc(Qs,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(n,t,e,i,s,r,o){let a=ma.distanceSqToPoint(n);if(a<e){let l=new D;ma.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ur=class extends Ae{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class n extends re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new Ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let A=i+u/e*s;c.x=t*Math.cos(A),c.y=t*Math.sin(A),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dr=class n extends re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],A=[],m=0,y=[],p=i/2,f=0;I(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(A,2));function I(){let g=new D,b=new D,w=0,T=(e-t)/i;for(let B=0;B<=r;B++){let S=[],x=B/r,R=x*(e-t)+t;for(let k=0;k<=s;k++){let _=k/s,q=_*l+a,W=Math.sin(q),O=Math.cos(q);b.x=R*W,b.y=-x*i+p,b.z=R*O,u.push(b.x,b.y,b.z),g.set(W,T,O).normalize(),d.push(g.x,g.y,g.z),A.push(_,1-x),S.push(m++)}y.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){let x=y[S][B],R=y[S+1][B],k=y[S+1][B+1],_=y[S][B+1];(t>0||S!==0)&&(h.push(x,R,_),w+=3),(e>0||S!==r-1)&&(h.push(R,k,_),w+=3)}c.addGroup(f,w,0),f+=w}function M(g){let b=m,w=new Ut,T=new D,B=0,S=g===!0?t:e,x=g===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*x,0),d.push(0,x,0),A.push(.5,.5),m++;let R=m;for(let k=0;k<=s;k++){let q=k/s*l+a,W=Math.cos(q),O=Math.sin(q);T.x=S*O,T.y=p*x,T.z=S*W,u.push(T.x,T.y,T.z),d.push(0,x,0),w.x=W*.5+.5,w.y=O*.5*x+.5,A.push(w.x,w.y),m++}for(let k=0;k<s;k++){let _=b+k,q=R+k;g===!0?h.push(q,q+1,_):h.push(q+1,q,_),B+=3}c.addGroup(f,B,g===!0?1:2),f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function zs(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _n=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends _n{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fl:r=t,a=2*e-i;break;case pl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fl:o=t,l=2*i-e;break;case pl:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,A=this._weightNext,m=(i-e)/(s-e),y=m*m,p=y*m,f=-d*p+2*d*y-d*m,I=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,M=(-1-A)*p+(1.5+A)*y+.5*m,g=A*p-A*y;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+I*o[c+b]+M*o[l+b]+g*o[u+b];return r}},Ma=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xa=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,A=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[A+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let A=0;A!==i;++A)e[d+A]=e[u+A]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=jo;var $i=class extends ti{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Xs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ti{};ya.prototype.ValueTypeName="color";var Ea=class extends ti{};Ea.prototype.ValueTypeName="number";var Sa=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends ti{InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends ti{constructor(t,e,i){super(t,e,i)}};tn.prototype.ValueTypeName="string";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=Xs;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends ti{};va.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let A=c[u],m=c[u+1];if(A.global&&(A.lastIndex=0),A.test(h))return m}return null}}},om=new wa,Ca=class{constructor(t){this.manager=t!==void 0?t:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a="\\[\\]\\.:\\/",am=new RegExp("["+_a+"]","g"),ka="[^"+_a+"]",lm="[^"+_a.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",ka),hm=/(WCOD+)?/.source.replace("WCOD",lm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka),fm=new RegExp("^"+cm+hm+um+dm+"$"),pm=["material","materials","bones","map"],Ia=class{constructor(t,e,i){let s=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Ia;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var hc=new ae,kn=class{constructor(t,e,i=0,s=1/0){this.ray=new Xi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(t,e=!0,i=[]){return Ta(t,this,i,e),i.sort(uc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ta(t[s],this,i,e);return i.sort(uc),i}};function uc(n,t){return n.distance-t.distance}function Ta(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ta(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qn={pinkGold:{id:"pinkGold",name:"\u7C89\u91D1\u661F\u6CB3",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"\u51B0\u84DD\u6781\u5149",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"\u7ECF\u5178\u7EFF\u91D1",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"\u7D2B\u7F57\u5170\u661F\u4E91",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}};var ds={low:{id:"low",label:"\u6D41\u7545",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"\u6807\u51C6",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"\u7CBE\u7EC6",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}};var Ie=Math.PI*2,ms=9.5,rn=.88,Am=4.85,Pa=3.72,Yn=512,Ga=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],Mr=(n,t,e)=>Math.max(t,Math.min(e,n)),Ne=n=>{let t=Mr(n,0,1);return t*t*(3-2*t)};function mm(){let n=new Float32Array(Yn*Ga.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");Ga.forEach((i,s)=>{t.setAttribute("d",i);let r=t.getTotalLength();for(let o=0;o<Yn;o++){let a=t.getPointAtLength(r*o/(Yn-1)),l=(s*Yn+o)*4;n[l]=a.x*.01,n[l+1]=-a.y*.01}});let e=new hr(n,Yn,Ga.length,_e,Xe);return e.needsUpdate=!0,e}var ps=class{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){let i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(Ie*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}};function Pe(n,t=0){let e=Math.max(0,1-n),i=Pa*Math.pow(e,.9),s=Ie*Am*n+.35+t,r=rn+(ms-rn)*n;return[i,s,r]}function As(n){let t=Math.max(0,1-n),e=.32+.095*Math.pow(Math.sin(n*Ie*2.4+.6),2);return Math.min(e*Math.sqrt(t),.72*(ms-rn)/.9*t)}var sn=1600,On=(()=>{let n=new Float64Array(sn+1),[t,e,i]=Pe(0),s=[t*Math.cos(e),i,t*Math.sin(e)],r=0;for(let o=1;o<=sn;o++){let[a,l,c]=Pe(o/sn),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),n[o]=r,s=h}return n})();function gr(n,t=0,e=1){let i=Math.max(0,Math.floor(t*sn)),s=Math.min(sn,Math.ceil(e*sn)),r=n.between(On[i],On[s]);for(;i+1<s;){let a=i+s>>1;On[a]<r?i=a:s=a}let o=Math.max(1e-9,On[s]-On[i]);return Mr((i+(r-On[i])/o)/sn,t,e)}var gm=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: \u4E3B\u8272\u8C03\u7D22\u5F15(0..4), y: \u4EAE\u5EA6\u589E\u76CA, z: \u8F85\u52A9\u8272\u6DF7\u5408\u6743\u91CD
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. \u6811\u4F53\u6A21\u5F0F\u52A8\u6001\uFF08Y-up\uFF09
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. \u5F00\u573A\u81EA\u5E95\u5411\u4E0A\u87BA\u65CB\u751F\u957F\u52A8\u753B
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // \u4EC5\u6811\u8EAB\u7C92\u5B50\u91CD\u7EC4\u3002\u6570\u5B57\u968F\u76F8\u673A\u671D\u5411\u6392\u5217\uFF0C\u4FDD\u7559\u8584\u8584\u4E00\u5C42\u666F\u6DF1\u3002
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${Yn}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. \u6811 <-> \u661F\u4E91 \u5E73\u6ED1\u53D8\u5F62\uFF08u_scatter <= 0.001 \u65F6\u76F4\u63A5\u8D70\u5FEB\u901F\u8DEF\u5F84\u8DF3\u8FC7\u661F\u4E91\u8FD0\u7B97\uFF09
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // \u661F\u4E91\u6563\u5F00\u6001\u53EA\u4FDD\u7559 75% \u7C92\u5B50\uFF0C\u517C\u987E\u901A\u900F\u7F8E\u611F\u4E0E\u9AD8\u5E27\u7387
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. \u70B9\u51FB / \u634F\u5408\u89E6\u53D1\u7684 3D \u661F\u5149\u8109\u51B2\u6CE2\u7EB9
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. \u4E1D\u5E26\u7C92\u5B50\u540C\u6B65\u6D41\u5149\u8109\u51B2
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // \u5229\u7528 modelViewMatrix \u7B2C 2 \u5217 + \u7B2C 4 \u5217\u76F4\u63A5\u6C42\u8F74\u5FC3 clip.w\uFF0C\u907F\u514D\u989D\u5916\u77E9\u9635\u4E58\u6CD5
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // \u5927\u6C14\u900F\u89C6\uFF1A\u8FDC\u7AEF\u7C92\u5B50\u7565\u6697\u5E76\u5411\u4E3B\u9898\u591C\u7A7A\u8272\u8C03\u878D\u5408\uFF0C\u589E\u5F3A\u7A7A\u95F4\u7EB5\u6DF1\u611F
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // \u4FDD\u7559\u6811\u811A\u5185\u516D\u5708\u5149\u7EB9\uFF0C\u5916\u76D8\u548C\u753B\u9762\u5E95\u7F18\u7684\u661F\u5C18\u67D4\u548C\u6E10\u6697\u3002
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,Mm=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // \u9AD8\u5360\u6BD4\u5706\u70B9\u7C92\u5B50\u7684\u5FEB\u901F\u5408\u5E76\u8DEF\u5F84\uFF08\u907F\u514D\u6DF1\u5C42\u5206\u652F\u53D1\u6563\uFF09
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,fs=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],kc=5.1,xr=2.15,Na=.83,Gc=224,Lc=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${kc}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${xr} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${Gc}.0);
}
`,_c=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${fs.map(([n,t])=>`vec2(${n.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Na};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Na} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${xr};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,xm=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // \u6811\u51A0\u8FD1\u4F3C\u4E3A\u9525\u9762\uFF0C\u7528\u76F8\u673A\u7A7A\u95F4\u7684\u65B9\u5411\u7167\u4EAE\u9762\u5411\u6811\u7684\u4E00\u4FA7\u3002
  float treeY = clamp(p.y, ${rn}, ${ms});
  float radius = ${Pa} * (1.0 - (treeY - ${rn}) / (${ms} - ${rn}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,ym=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // \u540C\u4E00\u7247\u96EA\u82B1\u7684\u516D\u6761\u4E3B\u8F74\u5171\u4EAB\u5206\u679D\u6BD4\u4F8B\uFF0C\u679D\u68A2\u9010\u6E10\u6536\u7EC6\u3002
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // \u51B0\u6676\u968F\u98CE\u8F7B\u8F7B\u503E\u659C\uFF0C\u53CD\u5149\u6CBF\u6676\u9762\u79FB\u52A8\u3002
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`,yr=class{constructor(t){this.particleCount=0,this.group=new be,this.geometry=new re,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new D(u[0],u[1],u[2]))},u_skyAtmo:{value:new D(...t.skyGlow)},u_starCore:{value:new D(...t.starCore)},u_pulseOrigin:{value:new D(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Zt({glslVersion:Ge,uniforms:this.uniforms,vertexShader:gm,fragmentShader:Mm,transparent:!0,depthWrite:!1,depthTest:!1,blending:De}),this.points=new Qe(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new re,this.starGeometry.setAttribute("position",new Kt([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new D(...t.starBody)},u_starCore:{value:new D(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Zt({glslVersion:Ge,uniforms:this.starUniforms,vertexShader:Lc,fragmentShader:_c,transparent:!0,depthWrite:!1,depthTest:!1,blending:De}),this.starPoints=new Qe(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new D,this.starDepthPoints=new Qe(this.starGeometry,new Zt({glslVersion:Ge,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Lc,fragmentShader:_c,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;let e=new ps(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=e.between(-13.5,13.5),s[u*3+1]=e.between(-2,21.5),s[u*3+2]=e.between(-7,10.5),r[u]=e.between(.76,1.4),o[u]=e.between(0,Ie),a[u]=e.between(.52,.98),l[u]=(e.rand()<.5?-1:1)*e.between(.16,.4);this.bigSnowGeometry=new re,this.bigSnowGeometry.setAttribute("position",new Qt(s,3)),this.bigSnowGeometry.setAttribute("aSize",new Qt(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new Qt(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new Qt(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new Qt(l,1));let c=t.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new D(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new Zt({glslVersion:Ge,uniforms:this.bigSnowUniforms,vertexShader:xm,fragmentShader:ym,transparent:!0,depthWrite:!1,depthTest:!1,blending:De}),this.bigSnowPoints=new Qe(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,e=1.14){let i=new ps(2026),s=new ps(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=M=>Math.max(1,Math.round(M*t)),A=(M,g,b,w,T)=>{if(w===4||w===5||w===12)return[M,g,b];let B=Math.atan2(b,M)+T.normal(0,.65)+g*.22,S=w===0||w===13||w===14?T.between(6.5,19.5):T.between(3.2,13.8),x=T.between(-.68,.78),R=4.6+Math.sin(x)*S*.68+T.normal(0,.45),k=Math.cos(x)*S;return[k*Math.cos(B),R,k*Math.sin(B)]},m=(M,g,b,w,T,B,S,x,R=0,k=i)=>{r.push(M,g,b);let[_,q,W]=A(M,g,b,x,k);o.push(_,q,W),a.push(w,T,B),l.push(S),c.push(k.between(0,Ie)),h.push(x),u.push(R)},y=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],p=y.map(M=>Math.pow(M,.8)),f=p.reduce((M,g)=>M+g,0),I=()=>{let M=i.rand()*f;for(let g=0;g<y.length;g++)if(M-=p[g],M<=0)return g;return y.length-1};for(let M=0;M<d(65e3);M++){let g=y[I()],b=i.between(0,Ie),w=g+.075*Math.sin(3*b+g*.8)+.04*Math.sin(7*b-g)+i.normal(0,.1+g*.016),T=Ne((w-10.5)/6.5);w+=.1*Math.pow(Math.max(0,w-10),2);let B=i.pick([0,1,2],[.46,.34,.2]),S=i.between(.45,.95)*(1-T);m(w*Math.cos(b),i.normal(.02,.04),w*Math.sin(b),B,S,.25,i.between(.045,.095),0)}for(let M=0;M<d(48e3);M++){let g=Math.sqrt(i.between(4,275.56000000000006)),b=i.between(0,Ie),w=Ne((g-10.5)/6.5);g+=.1*Math.pow(Math.max(0,g-10),2);let T=i.pick([0,1,3],[.44,.32,.24]),B=i.between(.25,.72)*(1-w);m(g*Math.cos(b),i.normal(.01,.05),g*Math.sin(b),T,B,.18,i.between(.044,.096),0)}for(let M=0;M<d(24e3);M++){let g=i.int(4),b=i.between(2.5,16),w=g*Math.PI/2+b*.33+i.normal(0,.1),T=i.between(.28,.8)*(1-Ne((b-10.5)/6.5));b+=.1*Math.pow(Math.max(0,b-10),2);let B=g===1?1:0;m(b*Math.cos(w),i.normal(.04,.035),b*Math.sin(w),B,T,.2,i.between(.05,.102),0)}for(let M=0;M<d(4200);M++){let g=Math.sqrt(i.between(6.25,256)),b=i.between(0,Ie),w=1-Ne((g-10.5)/6.5);g+=.1*Math.pow(Math.max(0,g-10),2);let T=i.pick([4,0,1],[.45,.29,.26]);m(g*Math.cos(b),i.between(.03,.12),g*Math.sin(b),T,1.15*w,.2,i.between(.094,.21),7)}for(let M=0;M<d(800);M++){let g=Math.abs(i.normal(.2,.11)),b=i.between(0,Ie);m(g*Math.cos(b),i.normal(.4,.18),g*Math.sin(b),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);for(let M=0;M<d(5e4);M++){let g=gr(i),[b,w,T]=Pe(g),B=As(g),x=i.between(-1,1)*B,R=-.9*Pa/(ms-rn)*Math.pow(Math.max(.001,1-g),-.1),k=b+x*-.38+i.normal(0,.032*Math.sqrt(1-g)+.002),_=w+i.normal(0,.024),q=T+x*(1-R*.04)+i.normal(0,.025*Math.sqrt(1-g)+.002),W=i.pick([1,0,2],[.56,.28,.16]),O=i.between(.48,.96)*(.45+.55*Ne(g/.14));m(k*Math.cos(_),q,k*Math.sin(_),W,O,.25,i.between(.045,.095),1)}for(let M=0;M<d(18e3);M++){let g=gr(i),[b,w,T]=Pe(g),B=As(g),S=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),x=b-S*B*.38+i.normal(0,.022*Math.sqrt(1-g)+.001),R=T+S*B+i.normal(0,.017*Math.sqrt(1-g)+.001),k=i.between(.85,1.15)*(.4+.6*Ne(g/.12));m(x*Math.cos(w),R,x*Math.sin(w),2,k,.3,i.between(.048,.092),2)}for(let M=0;M<d(2e4);M++){let g=gr(i,0,.94),[b,w,T]=Pe(g),B=Math.pow(i.rand(),.6),S=(.28+.42*(1-g))*B,x=b+S*.2+i.normal(0,.12*Math.sqrt(1-g)),R=w+i.normal(0,.023),k=T-S+i.normal(0,.1*Math.sqrt(1-g)),_=i.pick([1,3,0],[.45,.4,.15]);m(x*Math.cos(R),k,x*Math.sin(R),_,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let M=0;M<d(2e3);M++){let g=gr(i,.81,1),[b,w,T]=Pe(g,Math.PI),B=As(g),S=T+i.between(-.5,.5)*B,x=b+i.normal(0,.014*Math.sqrt(1-g)),R=.85*Ne((g-.81)/.075);m(x*Math.cos(w),S,x*Math.sin(w),0,R,.25,i.between(.048,.087),2)}for(let M=0;M<d(25e3);M++){let g=Math.pow(i.rand(),1.25)*.96,[b,,w]=Pe(g),T=i.between(0,Ie),B=b*Math.sqrt(i.between(.035,1)),S=i.pick([1,3,0],[.46,.38,.16]);m(B*Math.cos(T),w,B*Math.sin(T),S,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let M=0;M<d(650);M++){let g=Math.pow(i.rand(),1.45)*.93,[b,,w]=Pe(g),T=i.between(0,Ie),B=b*Math.sqrt(i.between(.04,.96)),S=i.pick([2,4,1,0],[.33,.31,.28,.08]),x=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);m(B*Math.cos(T),w,B*Math.sin(T),S,1.15,.2,x,11,i.between(.15,.8))}for(let M=0;M<d(160);M++){let g=Math.pow(i.rand(),1.25)*.92,[b,,w]=Pe(g),T=b*i.between(.45,1.03),B=i.between(0,Ie),S=i.pick([2,4,0]);m(T*Math.cos(B),w,T*Math.sin(B),S,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let M=0;M<d(140);M++){let g=i.between(3.5,15),b=i.between(0,Ie),w=i.pick([4,0,1],[.45,.3,.25]);m(g*Math.cos(b),i.between(.05,.18),g*Math.sin(b),w,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let M=0;M<d(14e3);M++){let g=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),g,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let M=0;M<d(3200);M++){let g=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),g,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let M=0;M<d(65);M++){let g=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),g,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let M=0;M<d(1e4);M++){let g=Math.sqrt(s.between(14.44,272.25)),b=s.between(0,Ie),w=s.between(.65,1.15)*(1-Ne((g-10.5)/6.5));g+=.1*Math.pow(Math.max(0,g-10),2);let T=s.pick([4,2,1],[.44,.3,.26]);m(g*Math.cos(b),s.between(.025,.1),g*Math.sin(b),T,w,.2,s.between(.105,.22),13,0,s)}for(let M=0;M<d(4800);M++){let g=Math.sqrt(s.between(49,484)),b=s.between(0,Ie),w=-Math.log(Math.max(1e-7,s.rand()))+.08,T=(1-Ne((g-10)/13))*Math.exp(-w*.13),B=s.pick([0,2,1],[.45,.3,.25]);m(g*Math.cos(b),w,g*Math.sin(b),B,T*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Mr(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new Kt(r,3)),this.geometry.setAttribute("aScatterPos",new Kt(o,3)),this.geometry.setAttribute("aColorSpec",new Kt(a,3)),this.geometry.setAttribute("aSize",new Kt(l,1)),this.geometry.setAttribute("aPhase",new Kt(c,1)),this.geometry.setAttribute("aKind",new Kt(h,1)),this.geometry.setAttribute("aSpeed",new Kt(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){this.uniforms.u_digits.value??=mm()}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,e,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-Ne(o/.58)*(1-Ne(s))*(1-a),this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,e,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);let r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,e,i,s,r,o){let a=this.starUniforms,l=Ne((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;let c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=ei.lerp(c.y,kc,Ne(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);let h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);let u=l*(1+.34*Math.sin(Math.PI*l)),d=Mr(1.62*xr*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(Gc,o)),A=xr/(d*Na),m=(e-c.x)*s*A,y=(i-c.y)*r*A;if(Math.abs(m)>1||Math.abs(y)>1)return 1/0;let p=!1;for(let f=0;f<fs.length;f++){let[I,M]=fs[f],[g,b]=fs[(f+1)%fs.length];M>y!=b>y&&m<I+(g-I)*(y-M)/(b-M)&&(p=!p)}return p?h:1/0}dispose(){this.uniforms.u_digits.value?.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}};var Em=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,Sm=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`,Er=class{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new D(...t.ribbonColor)}},this.material=new Zt({glslVersion:Ge,uniforms:this.uniforms,vertexShader:Em,fragmentShader:Sm,transparent:!0,depthWrite:!1,depthTest:!1,side:Ce,blending:De}),this.mesh=new ne(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){let e=[],i=[],s=[],r=[];for(let a=0;a<2;a++){let l=e.length/3,c=a*Math.PI;for(let h=0;h<900;h++){let u=h/899,[d,A,m]=Pe(u,c),y=As(u)*(a===0?1.05:.72),p=Math.cos(A),f=Math.sin(A);for(let I of[-1,1]){let M=d-I*y*.36,g=m+I*y;e.push(M*p,g,M*f),i.push(I),s.push(u)}}for(let h=0;h<899;h++){let u=l+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}let o=new re;return o.setAttribute("position",new Kt(e,3)),o.setAttribute("aEdge",new Kt(i,1)),o.setAttribute("aProgress",new Kt(s,1)),o.setIndex(r),o}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}};var yi=600,vm=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,wm=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`,Sr=class{constructor(){this.positions=new Float32Array(yi*3),this.velocities=new Float32Array(yi*3),this.colors=new Float32Array(yi*3),this.sizes=new Float32Array(yi),this.ages=new Float32Array(yi),this.maxAges=new Float32Array(yi),this.lives=new Float32Array(yi),this.cursor=0,this.geometry=new re,this.geometry.setAttribute("position",new Qt(this.positions,3)),this.geometry.setAttribute("aColor",new Qt(this.colors,3)),this.geometry.setAttribute("aSize",new Qt(this.sizes,1)),this.geometry.setAttribute("aLife",new Qt(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Zt({glslVersion:Ge,uniforms:this.uniforms,vertexShader:vm,fragmentShader:wm,transparent:!0,depthWrite:!1,depthTest:!1,blending:De}),this.points=new Qe(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){let r=this.cursor;this.cursor=(this.cursor+1)%yi;let o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;let a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;let h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<yi;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;let r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;let o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}};var Cm=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Im=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`,vr=class{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new re,this.posAttr=new Qt(this.positions,3),this.posAttr.setUsage(Ic),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new Qt(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new D(1,.9,.7)},u_opacity:{value:0}},this.material=new Zt({glslVersion:Ge,uniforms:this.uniforms,vertexShader:Cm,fragmentShader:Im,transparent:!0,depthWrite:!1,depthTest:!1,side:Ce,blending:De}),this.mesh=new ne(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new D,this.dir=new D,this._head=new D,this._tail=new D,this._forwardXZ=new D,this._rightXZ=new D,this._viewDir=new D,this._side=new D}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);let e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;let o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;let r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}let o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;let c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);let h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);let u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var on=(n,t,e)=>Math.max(t,Math.min(e,n)),wr=(n,t,e)=>{let i=on((e-n)/(t-n),0,1);return i*i*(3-2*i)},Tm=2.399963229728653,gs=Math.PI*2,Qn=1.2,Cr=class{constructor(t){this.renderer=t,this.group=new be,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Lt("#f9dda0"),this._camDir=new D,this._targetPos=new D,this._lookDummy=new Ue,this._projVec=new D,this._worldPos=new D,this._camRight=new D,this._camUp=new D,this._raycaster=new kn,this._pointer=new Ut,this._localRay=new Xi,this._inverse=new ae,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new us(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();let e=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<e.count;i++)e.setX(i,1-e.getX(i));this.sharedFrameGeom=new us(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new dr(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);let e=new Lt("#ffffff").lerp(this.themeAccent,.15);for(let i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){let s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;let a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,gs),a.arc(256,256,r-1,0,gs),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");let c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);let h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();let d=new ur(o);return d.colorSpace=me,d.generateMipmaps=!0,d.minFilter=oi,d.magFilter=Ee,d.anisotropy=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4),d}addPhoto({id:t,dataUrl:e}){if(this.items.some(p=>p.id===t))return;let i=new be;i.scale.setScalar(.001),i.visible=!1;let s=new Ae;s.colorSpace=me,s.generateMipmaps=!0,s.minFilter=oi,s.magFilter=Ee,s.anisotropy=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4);let r=new Image;/^https?:\/\//i.test(e)&&(r.crossOrigin="anonymous"),r.onload=()=>{let p=Math.min(r.width,r.height),f=(r.width-p)*.5,I=(r.height-p)*.5,M=Math.min(768,Math.max(256,p)),g=document.createElement("canvas");g.width=M,g.height=M;let b=g.getContext("2d",{colorSpace:"srgb"})||g.getContext("2d");b?(b.drawImage(r,f,I,p,p,0,0,M,M),s.image=g):s.image=r,s.needsUpdate=!0},r.src=e;let o=new Fi({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new ne(this.sharedPhotoGeom,o);a.position.z=.02;let l=new be,c=new Fi({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new ne(this.sharedRimGeom,c),u=new ne(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;let d=new Lt("#ffffff").lerp(this.themeAccent,.15),A=new Fi({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Ce}),m=new ne(this.sharedFrameGeom,A);l.add(h,m,u,a),i.add(l),this.group.add(i);let y=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:m,photoMesh:a,photoMat:o,frameMat:A,tex:s,treeBase:new D,scatterBase:new D,targetPos:new D,screenPos:new Ut,baseScreenPos:new Ut,screenRadius:0,depth:0,phase:y*Math.PI*2,isFocused:!1,flipTime:Qn,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){let e=this.items.findIndex(s=>s.id===t);if(e===-1)return;let[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(let t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){let t=this.items.length;if(t)for(let e=0;e<t;e++){let i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=Pe(s),a=r*1.15+.18,l=e*Tm+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));let c=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,u=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(let l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;let c=Math.hypot(this._projVec.x-e,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){let e=this.items.find(i=>i.id===t);return e?e.isFocused?Qn-e.flipTime:Qn:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);let a=t.projectionMatrix.elements[5]*s*.5,l=null,c=1/0,h=null,u=!1;for(let d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);let A=d.photoMesh.matrixWorld,m=-this._worldPos.setFromMatrixPosition(A).applyMatrix4(t.matrixWorldInverse).z;if(m<=t.near||m>=t.far)continue;let y=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(A).invert());if(Math.abs(y.direction.z)<1e-5)continue;let p=-y.origin.z/y.direction.z;if(p<=0)continue;y.at(p,this._worldPos);let f=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(A).applyMatrix4(t.matrixWorldInverse).z>o)continue;let I=d.cardGroup.scale.x,M=p*I;f<=this.photoRadius&&M<c?(l=d.id,c=M):r&&f>this.photoRadius&&f<=this.photoRadius+r*m/(a*I)&&(u||=h!==null,h=d.id)}return l||(u?null:h)}_spaceCards(t,e,i,s){let r=this._layoutList;r.length=0;let o=t.aspect,a=o<.9,l=1,c=a?1.22:1;for(let h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;let u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){let d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(let h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){let d=r[u];for(let A=u+1;A<r.length;A++){let m=r[A],y=m.screenPos.x-d.screenPos.x,p=m.screenPos.y-d.screenPos.y,f=d.screenRadius+m.screenRadius+.026,I=Math.hypot(y,p);if(I>=f)continue;let M=(f-I)*.5,g=I>1e-6?y/I*M:M,b=I>1e-6?p/I*M:0;d.screenPos.x=on(d.screenPos.x-g,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=on(d.screenPos.y-b,-1+d.screenRadius,1-d.screenRadius),m.screenPos.x=on(m.screenPos.x+g,-o+m.screenRadius,o-m.screenRadius),m.screenPos.y=on(m.screenPos.y+b,-1+m.screenRadius,1-m.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(let h of r){let u=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,e,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;let c=wr(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;let h=wr(0,1,o),u=wr(.18,.72,o),d=e*.065,A=Math.cos(d),m=Math.sin(d),y=e*.025,p=Math.cos(y),f=Math.sin(y);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);let I=i.fov*Math.PI/180,M=Math.tan(I*.5),g=0;this._sortList.length=0;let b=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*on(Math.sqrt(14/this.items.length),.76,1);for(let w of this.items){let T=w.treeBase.x*A-w.treeBase.z*m,B=w.treeBase.x*m+w.treeBase.z*A,S=e*.65+w.phase,x=w.scatterBase.x*p-w.scatterBase.z*f+Math.cos(S*.73)*.18,R=w.scatterBase.x*f+w.scatterBase.z*p,k=w.scatterBase.y+Math.sin(S)*.2;w.targetPos.set(T+(x-T)*h,w.treeBase.y+(k-w.treeBase.y)*h,B+(R-B)*h)}u>.01&&this._spaceCards(i,h,b,M);for(let w of this.items){let T=s==="FOCUS"&&w.id===r,B=s==="SCATTER"&&w.id===l,S=T?1:b,x=T?1:(s==="FOCUS"?.16:1)*u*c,R=this._targetPos.copy(w.targetPos);if(T){let O=w.cardW*.5/(.59*M*Math.max(.55,i.aspect)),X=w.cardH*.5/(.51*M),Y=on(Math.max(O,X),1.65,5.8);R.copy(i.position).addScaledVector(this._camDir,Y),w.isFocused||(w.flipTime=0,w.flipStart=w.coin.rotation.y%gs)}if(w.isFocused=T,w.flipTime<Qn){w.flipTime=Math.min(Qn,w.flipTime+t);let O=w.flipTime/Qn,X=(2+Math.ceil(w.flipStart/gs))*gs;w.coin.rotation.y=ei.lerp(w.flipStart,X,wr(0,1,O)),w.coin.rotation.z=.12*Math.sin(Math.PI*O)}this._lookDummy.position.copy(R),this._lookDummy.lookAt(i.position),T||this._lookDummy.rotateZ(.037*Math.sin(e*.65+w.phase));let k=1-Math.exp(-t*(T?6.2:5.5));w.cardGroup.position.lerp(R,k),w.cardGroup.quaternion.slerp(this._lookDummy.quaternion,k);let _=w.cardGroup.scale.x,q=_+(S-_)*k;w.cardGroup.scale.setScalar(q),w.currentOpacity+=(x-w.currentOpacity)*(1-Math.exp(-t*8)),x===0&&w.currentOpacity<.004&&(w.currentOpacity=0);let W=w.currentOpacity>.004;w.cardGroup.visible=W,W&&(w.photoMat.opacity=w.currentOpacity,w.metal.opacity=w.currentOpacity,w.frameMat.opacity+=(w.currentOpacity*(B?1:.88)-w.frameMat.opacity)*(1-Math.exp(-t*12)),w.sortDepth=T?-1:-this._projVec.copy(w.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(w),g=Math.max(g,w.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((w,T)=>T.sortDepth-w.sortDepth);for(let w=0;w<this._sortList.length;w++){let T=this._sortList[w],B=w*4;T.rim.renderOrder=B,T.frameMesh.renderOrder=B+1,T.back.renderOrder=B+2,T.photoMesh.renderOrder=B+3}}this.anyOpacityVisible=g>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}};var Qa=8,Pc=36,Rm=2*Qa*Math.tan(ei.degToRad(Pc/2)),qa=4.55,zn=.64,bm=1,qc=1.2,Oa=228,Ir=6,Bm=[.5,.5,.9,.82],Dm={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},Um={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},Vm=[.5,.5,.92,.9],Fm={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},Lm={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},_m=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function km(n,t,e,i,s=1,r=!1){let c=n/t<qc?r?Fm:Dm:r?Lm:Um,h=r?Vm:Bm,[u,d,A,m]=s===1?h:c[s][i],y=Math.min(n*A,t*m*e);return{x:n*u,y:t*d,width:y,height:y/e}}function Gm(n,t,e){let i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=(o*t+a)*4,c=n[l+3]/255;if(c<.08)continue;let h=(a+.5)/t-.5,u=.5-(o+.5)/e,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(n[l]/255,n[l+1]/255,n[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function Nm(n){let t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();let e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);let{data:a}=o.getImageData(0,0,r.width,r.height),l=Gm(a,r.width,r.height);return l.aspect=e/i,l.source=t,l}var Pm=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${zn}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${qa}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Qa}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${zn}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,qm=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${zn}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${zn}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // \u5C3E\u8FF9\u6CBF\u540C\u4E00\u6761\u98DE\u884C\u8F68\u8FF9\u9519\u65F6\u91C7\u6837\u3002\u706B\u661F\u53D7\u963B\u51CF\u901F\uFF0C\u968F\u540E\u7565\u5411\u4E0B\u5760\u3002
    float t = u_age - ${zn} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${Oa}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,Om=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Nc=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Ym=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`,Ya=class{constructor(){this.shot=null,this.stage=new be,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Ut},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Ut},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Lt}};let t=i=>new Zt({uniforms:this.uniforms,vertexShader:i,fragmentShader:Om,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new Qe(new re,t(Pm)),this.sparks=new Qe(new re,t(qm)),this.sparks.material.blending=De;let e=new Float32Array(Oa*Ir*3);for(let i=0;i<Oa;i++)for(let s=0;s<Ir;s++){let r=(i*Ir+s)*3;e[r]=i,e[r+1]=s/Ir}this.sparks.geometry.setAttribute("position",new Qt(e,3)),this.backdrop=new ne(new xi(1,1),new Zt({uniforms:{u_age:this.uniforms.u_age},vertexShader:Nc,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${qa}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new ne(new xi(1,1),new Zt({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Nc,fragmentShader:Ym,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new re;let t=this.detail.material.uniforms.u_image;t.value?.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new Qt(t.positions,3)),this.photo.geometry.setAttribute("aColor",new Qt(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new Qt(t.opacity,1)),t.source){let i=new Ae(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,l){let c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=qa)return this.clear(),!1;let h=km(e,i,c.aspect,r,o,a),u=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;c.launched||(c.launched=!0,l?.("launch",{pan:u,big:o===1})),c.age>=zn&&!c.bursted&&(c.bursted=!0,l?.("burst",{pan:u,big:o===1}));let d=Rm/i,A=e/i<qc,m=A?e/2:e/(2*o),y=A&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,m)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,y)*d),this.uniforms.u_sparkSize.value=ei.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=ei.smoothstep(c.age,1.52,2.02)*(1-ei.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(let t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}},Tr=class{constructor(t=()=>{},e=Nm,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Li,this.scene.visible=!1,this.camera=new ge(Pc,1,.1,30),this.camera.position.z=Qa}get playing(){return this.run!==null}get hasPhotos(){return!!this.run?.photos.length}start(t,e=!1,i=!1){if(this.playing)return!1;let s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(..._m[t.length%6])}let r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){let a=new Ya;this.slots.push(a),this.scene.add(a.stage)}let o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;let{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(let s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;let e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){let o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}let a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);let l=o.group?.size??o.slots.length,c=a?o.group?.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c?.length&&o.launchDelay===0){let u=o.slots.find(d=>!d.shot);u&&(u.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?bm:0,o.shown++)}let h=!1;for(let[u,d]of o.slots.entries())d.update(t,i,s,r,u,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(let t of this.slots)t.dispose()}};var Qm="landscape-rotated";function Rr(){return document.body.classList.contains(Qm)}function za(n,t,e){let i=n.getBoundingClientRect();return Rr()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}var Te=(n,t,e)=>Math.max(t,Math.min(e,n)),Oc=3.46,Ha=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,zm=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,Hm=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,Wm=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`,br=class{constructor(t,e={}){this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality=this.mobile?"medium":"high",this.themeId="classicEmerald",this.targetTheme=qn[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new D(...s)),starBody:new D(...this.targetTheme.starBody),starCore:new D(...this.targetTheme.starCore),skyBase:new D(...this.targetTheme.skyBase),skyGlow:new D(...this.targetTheme.skyGlow),floorHaze:new D(...this.targetTheme.floorHaze),ribbonColor:new D(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Ut,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;let i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new D,this._crownVec=new D(0,9.93,0),this._raycaster=new kn,this._ndc=new Ut,this._hitPlane=new Ke,this._hitPoint=new D,this._camDir=new D,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new cr({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=ai,this.renderer.outputColorSpace=me,this.renderer.autoClear=!1;let t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Li,this.photoScene=new Li,this.camera=new ge(47,1,.1,180),this.treeParticles=new yr(this.targetTheme),this.ribbonMesh=new Er(this.targetTheme),this.sparkBurst=new Sr,this.shootingStars=[1.5,4,6.5].map(t=>new vr(t)),this.photoWall=new Cr(this.renderer),this.photoFireworks=new Tr((t,e,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,e)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Li,this.postCamera=new hs(-1,1,1,-1,0,1),this.extractMat=new Zt({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:Ha,fragmentShader:zm,depthTest:!1,depthWrite:!1}),this.blurMat=new Zt({uniforms:{u_tex:{value:null},u_step:{value:new Ut(.002,0)}},vertexShader:Ha,fragmentShader:Hm,depthTest:!1,depthWrite:!1}),this.compositeMat=new Zt({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new D(...this.targetTheme.skyBase)},u_skyGlow:{value:new D(...this.targetTheme.skyGlow)},u_floorHaze:{value:new D(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:Ha,fragmentShader:Wm,depthTest:!1,depthWrite:!1}),this.quadMesh=new ne(new xi(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i){return new $e(t,e,{type:i?en:je,minFilter:Ee,magFilter:Ee,wrapS:ri,wrapT:ri,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,e){this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose();let i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){let e=ds[t]||ds.medium;this.quality=e.id;let i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){qn[t]&&(this.themeId=t,this.targetTheme=qn[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){let t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;let i=this.photoFireworks.hasPhotos?3:Oc;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,e){let i=this.countdownElapsed??-1,s=this.fireworkCountdown?ei.smoothstep(i,3,Oc):0,r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));let o=Math.max(this.scatterFactor,Te(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,e,i=0){let s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,10)}focusPhoto(t,e=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;let r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;let t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;let e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;let t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,e){let[i,s]=za(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(Te(t,-.95,.95),Te(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);let i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=Te(this._hitPoint.x,-8,8),this._hitPoint.y=Te(this._hitPoint.y,.3,10.6),this._hitPoint.z=Te(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){let i=!!(t?.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){let s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){let o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){let c=14+8*Te((l-8)/48,0,1),h=(1-Math.exp(-e*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}let r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{let l=1-Math.exp(-e*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{let u=Te(c*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}let h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{let u=Te(h*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=Te(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){let s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-e*4.5);this.targetDistance=Te(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){let t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);let h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;let d=u.getContext("2d");if(!d)throw new Error("\u65E0\u6CD5\u521B\u5EFA\u6D77\u62A5\u753B\u5E03");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();let i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;let r=s.getContext("2d");if(!r)throw new Error("\u65E0\u6CD5\u521B\u5EFA\u56FE\u7247\u7ED8\u56FE\u73AF\u5883");if(r.drawImage(i,0,0),t&&e){let o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=e.rect,c=Rr(),[h,u]=za(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,A=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${A}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";let m=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,m,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;let a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){let e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);let r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){let e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?Te((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*e*s,o+l*i,l*e*r),this.camera.lookAt(0,o,0);let c=this.reading&&this.camera.aspect>1.1?.45:0;this.letterOffset=(this.letterOffset||0)+(c-(this.letterOffset||0))*.065,this.camera.projectionMatrix.elements[8]=this.letterOffset;let h=window.innerHeight<=560&&window.innerWidth>window.innerHeight,u=this.reading||h?0:this._isPortraitPhone()?.09:.155;this.headerOffset=(this.headerOffset??u)+(u-(this.headerOffset??u))*.07,this.camera.projectionMatrix.elements[9]=this.headerOffset,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}setGesturePerformanceMode(t){let e=!!t;this.gesturePerformanceMode!==e&&(this.gesturePerformanceMode=e,this._resize())}_resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=ds[this.quality]||ds.medium,s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(e*s)),l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));let c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){let e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!e&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u65B0\u52A0\u8F7D\u661F\u6CB3\u3002")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){let e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;let e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){let r=t.pointerType==="touch"||this.mobile?1:-1,o=Rr();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=Te(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){let r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=Te(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{let e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);let s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=Te(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){let t=e=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);let i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){let h=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*h}let s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;let r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));let o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);let a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();let l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,l),this.sparkBurst.update(i,l);for(let h of this.shootingStars)h.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;let c=e-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=e,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(let t of this.shootingStars)t.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}};var Yc="#ffd082",Zm="#fff7e2",Hn=n=>Math.max(0,Math.min(1,n)),Jm=n=>1-(1-Hn(n))**3,Qc=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function Ms(n){let t=document.createElement("canvas");t.width=t.height=48;let e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,Zm),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function xs(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}var Wa=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function Km(n,t,e,i){if(i(n)<=t*1.18)return[n];let s=Array.from(n),r=[n],o=1/0;for(let a=1;a<s.length;a++){let l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;let h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?e*1.35:0);u<o&&(o=u,r=[l,c])}return r}function Xm(n,t,e,i,s){let r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=Wa(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,u)=>{let d=n.height/2+(u-(e.length-1)/2)*r;t.fillText(h,n.width/2,d),t.strokeText(h,n.width/2,d)});let a=t.getImageData(0,0,n.width,n.height).data,l=[],c=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=c)for(let u=0;u<n.width;u+=c)a[(Math.floor(h)*n.width+Math.floor(u))*4+3]>120&&l.push([u-n.width/2+(Math.random()-.5)*c,h-n.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function jm(n,t,e,i){let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=M=>r.measureText(M).width,a=Math.min(e*(e>=820?.076:.125),i*.132,118),l=e*.86;r.font=Wa(a);let c=[n,t].filter(Boolean).map(M=>Km(M,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((M,g)=>M+g.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=Wa(d);let A=c.map(M=>Math.max(...M.map(o))),m=c.map((M,g)=>Xm(s,r,M,d,A[g])),y=m.length>1?d*.3:0,p=u*d*1.18+y,I=i*.49-p/2;for(let M of m)M.y=I+M.height/2,I+=M.height+y;return m}function _i(n,t,e,i,s,r,o=104){let a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{let u=h>=o,d=u?a:o,A=(h%o+Math.random())*(2*Math.PI/d),m=Math.random(),y=u?.27+m*.44:.75+m*.35;return{vx:Math.cos(A)*y,vy:Math.sin(A)*y,life:.8+Math.random()*(1.7-.8),size:u?2.5+m*2.5:4+m*3.5,seed:m,core:u}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:l}}function $m(n,t){let e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{let r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],A=(t?.72:.86)+.31*o;return _i(l,c,h,u,d,A,t?42:62)})}var tg=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,zc=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function eg(n,t,e,i,s,r,o){let a=Jm(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),c),n.lineTo(e-14*(1-a),c+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,xs(n,o,e-11*(1-a),c+h*5,7-h*.8)}function Hc(n,t,e,i,s,r=tg(t,i,s)){let o=e-t.start;if(o<-.56||o>=1.7)return;let a=t.x*i,l=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){eg(n,o,a,l,s,t.color,t.sprite);return}let c=zc(r,o),h=zc(r,o-.11),u=o*o*44,d=1-Hn(o/.21);d>0&&(n.globalAlpha=d*.9,xs(n,t.sprite,a,l,20+42*(1-d)));for(let A of t.sparks){if(o>=A.life)continue;let m=a+A.vx*c,y=l+A.vy*c+u,p=Hn((A.life-o)/.53)*(.74+.26*Math.cos(A.seed*32+o*24));n.globalAlpha=p*.53,n.beginPath(),n.moveTo(a+A.vx*h,l+A.vy*h+u-o*9),n.lineTo(m,y),n.stroke(),n.globalAlpha=p,xs(n,t.sprite,m,y,A.size),A.core&&A.seed>.65&&o>.27&&(n.globalAlpha=p*.7,xs(n,t.sprite,m+A.vx*8,y+9+o*10,2.8))}}function ig(n,t,e,i,s,r,o,a){let l=r?0:Hn((i-4+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;n.fillStyle=o.textColor;for(let d of t)for(let[A,m,y]of d.points){let p=y*Math.PI*2,f=e/2+A*h+Math.cos(p)*l*38,I=u+(d.y+m-u)*h+(16+Math.sin(p)*31)*l,M=.9+y*.8,g=r?.94:.72+.27*Math.cos(i*5+y*31);n.globalAlpha=Math.min(1,s*g*(1+.26*c)),n.fillRect(f-M*.5,I-M*.5,M,M),y>.93&&xs(n,a,f,I,3.8+c*2)}}function Wc(n,t,e,i){let s=t-n.start;if(s<-.56||s>=1.7)return;let r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}var Br=class{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1}={}){this.cancel();let s=this.canvas.getContext("2d");if(!s){e();return}let r=Qc(t.sender,16),o=Qc(t.fireworkText,24)||"\u5723\u8BDE\u5FEB\u4E50";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" \xB7 ")),this.canvas.hidden=!1;let a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=Ms("#ffb54b"),c=Ms("#ff826f"),h=Ms("#a2bbff"),u=Ms("#e9a9ff"),d=a?[]:i?$m([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[_i(.17,.25,.54,"#ffc877",l,1.03),_i(.8,.21,.72,"#b9caff",h,.94),_i(.31,.4,.94,"#ffad92",c,.85),_i(.71,.43,1.14,Yc,l,1.06),_i(.105,.51,1.47,"#b9caff",h,.69),_i(.89,.55,1.67,"#f2bdff",u,.81)],A=a?null:_i(.5,.49,i?d.at(-1).start+.95:2.36,Yc,l,1,304),m=A?A.start+.3:0,y=0,p=0,f,I,M,g,b=0,w=!1,T=B=>{if(I!==void 0&&(b+=Math.min(.12,(B-I)/1e3)),I=B,b>=m+4){this.cancel(),e();return}let S=this.canvas.clientWidth||window.innerWidth,x=this.canvas.clientHeight||window.innerHeight;if(S!==y||x!==p){y=S,p=x;let _=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(S*_),this.canvas.height=Math.round(x*_),s.setTransform(_,0,0,_,0,0),f=jm(r,o,S,x)}let R=this.getTheme();R!==M&&(M=R,g=Ms(M.accent),A&&(A.color=M.accent,A.sprite=g)),s.globalAlpha=1,s.clearRect(0,0,y,p);let k=b-m;if(s.globalCompositeOperation=a?"source-over":"lighter",A){for(let q of d)Wc(q,b,!1,this.onSound),Hc(s,q,b,y,p);let _=Math.min(y*.47,p*.59,460);Wc(A,b,!0,this.onSound),Hc(s,A,b,y,p,_)}if(k>=0){w||(w=!0,this.onSound("chime"));let q=(a?1:.48+.52*Hn(k/.22))*Hn((4-k)/1.05);ig(s,f,y,k,q,a,M,g)}this.frame=requestAnimationFrame(T)};this.frame=requestAnimationFrame(T)}};var Dr=[{id:"jingleBells",name:"\u{1F514} Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"\u2728 Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"\u{1F384} We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}];var Zc={"burst-sm-1.mp3":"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3a0xLvlNJY5dwvXaaYi8huVqfdwBAwAQEZqGTW3Lf6/b6//t//ukZCGJk6BwwzNiNnJsTihpPEbODhHDCk0I2cmquOFIwSc4p9Ho3531MqHVHL20+v+m1vp/1qlL5FzlILMDYzI2jkdiXTncLYgeyghJKIKBFPJkCAAAGaQABZTxYWMm4wiTIQONVM8HCtdtTku4sV5Ec26G+kY8MvhP8x3UVqZqRvNcs6qzkVv3////t6p/+ta6PN6rczKRfS0rPT9O/0//bpqjIyXcpBShMdFtyiBb7XlEEPUq0SDIomQkmPLwxCYT+CUI1rMtdhrbUmsv9WsxnduvIqell2MvpK9T6LG3uUR+NyWxLLFvHHHdLYqiRRhxlCsv6bfbf//vQvm5KN6SVetqGmnpI16Jv7v6L+3/pbvb7OQhSqjFAetZhhp1uwvIi5FG2W4/SjRYAWglh548qQAR/PSQeFkcRGHU+iTLEhkeLm3oo6zD8uXr02ztm7LPPV+0KdwSv6f//vb2t6Ky092pfUpN1ToRloroZXq92W/fMu/b//T06rqroqMwCRM4tNUmpHaQOSLoYWQttjjRVgnXLTI0iAhUYlUBUoIhCdQb2C/YNnQ4oT8mizmqLKMj6zI2WqmaorRMjZJbJJMp2el//6//+r+T+w824j5uadI2p0oruhlurolrEqUu//ukRCGP08RwQQJjT8J1bhhCYCueToHG+AaNPQHhuN9A0ado2QshjfNGmfNfkyz888z+GiM4UwaJFOKHMtqhNsmG06JNOvIlySIjEQSiRNh9cs0JWaZLnmpBdAAOazZxXSfF+XCd+d3cjVffKt2zS8x5l3TIqEwwoKYRPh/myLOSr/zmX48pqiyyhmkjeQRfMsmunXMT26zkRfTYY7mZbH8t+Z/6/4rn5bxuqGVMtXrael562ktJGkns2HUVCcePImhidJth4KRtNgPmZ0/UAFIE0JiVDmNzUyfWj6KSSWl9Fv6Lan/////bVjq//G1VS+qvV+f9X2VSZgJqFYwokMBCusYUBElxur6qX59VVU+qX6n9S//vJSlaFChlKW/VRShlJYVPisiRCklyRECQJExVE140iatIKgiCIZUIiZMApNoGUEsamReJYvJki6KqKklopP1P/SSeklR//1vX2+epfqx1SjHWP1L/6X3/pRmbY6UAhR1tVVc7szMfsSgIlSY6x/z/pbMdVquVKVqy2MalK4ylLalaEhRNe40iXFOxoiAMAIEgSDRCFQREqgWDSaGSxNMsTKoQFJtVTEFNRTMuOTkuM1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUZBIP8AAAKAAAAAgAAATQAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","burst-sm-2.mp3":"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","burst1.mp3":"//uUZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAA8AACG0AACCQkQFxceHiQpKS4uMzY2Ozs+QkJHR0pPT1JSV1tbX19jY2dsbG9zc3h4fHyAhISIjIyQkJWYmJycoaSkqamsrLG0tLm5vMDAxMjIzMzT19fb29/k5Ofn6+vv8vL29vr+/v8AAAA5TEFNRTMuOTlyAroAAAAAAAAAADTAJAOHjQAAwAAAhtDjBNMvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//t0RAADIAAAR4AAAAgAAAjAAAABDem5GRT1AAnXuGMinqABX8gBjFfH/HfGgWw4G4es51uKW9i01FsAFg1kBAIgwhC7C/C8IScgLOPCQzVFPH7mGK9B4QFkEWLb6vkDHz6nnsp7mKhhlT9DG1fdKHn/nmN//pq+p+6bN3+qr/7f///6p0mJdjjzEZmVE3PnsQh22pYAExivhXs7ETgtiAfHWc629J2pppDkAFg1mEAiCQhC7BvC8IRuPCxw8MMcgZFPH7mR+T0HhAWQRYtvox548bMzOrmKhhlSfU99G21MM/PMZ/pV9F6dX6ZhjVak90MMo38xv//T6N6aLsl0ax9lRWsqENZG0qpDCCADcwAxBjCEMiAMhkABBxiaVbNj//vkZAsACIiASv52oADFEAmvzcwAIFF5TFncgArNL6pDMvAAHANww/gwE1ZVLWpGNgfGFoEPRdQltbNOFzOpUPHaJTBEBxlANTjEFg4M2J4GXGRDbSaAxyKQMNgMY4PUDCYYzEACBkWCxwERhCgvI4doy5BiGEcLcOAhpJAYQAgGIA8GJADgIAMS50l500I0ZMWMih0uAQBIKBYBQfgYDAZwCQQIcbE4lzpeNjA0JwxEOAwUAALCQG6QCgcBueCEE86YVHyfL7pjIGpXLYDAbDgxsBisTcDcwAYCBbDsxtmk0TNHNxmzZA6kOIA4CEgQ0VILggMCAIlQ+cfH/80JxF6f8LPhwJAgbaBhMPuaGCJuRNNP/6v////q////N+omOWM2hABACkJBYDgUiABD9O41trIBHX4YK3yA8WNzPiD+LDI4GuaBwgrRMEQckAIdajc3QEYAooQYJ7D0ETUdZNCzwtdBR1fLjqaKoDgQuCPAbESQLxi5gYGhUOGh4zD0w2AiINsxWWzhXKqaflxZBmKpAhAAcI+D/1rNyv1m6YlAOeTI4xOZ4cgLn1W+kpN7UEGNFjiEEAuYLg4BZZfFJh9C7//TL7Vuxum5E1MQATsMhKhySaZSIkT6f//////////5EwAQAAGzHseTFpCDG3BzUApTVgfDhEyDPgYDFsQzCsDjCgYDB8TA4shoajFoRDAkRwweBgEgKFBxvGQCSQgBRMcFGoIifM3hjcIARYySl4hJBQJgiiFFBEh6a6qHckFeR/0nw5UaTR8MIBBMMgAo9xlLFosyUWgyGhUVnSRSCoQG3dYalZA8D6tDSGZk28OM4UfXIpmiixJfjQFh2kQpw2bwBHo64sMSmloX6yZQzpwWzt+4jltjjdJUksRjFJuip8pV3VmVvVRQLC34kj11pdSfW7XywymccMZ2m5emMsu6ceJwBdf2XTlivlfwws1bnLd25Wo5nDHOtP8pc6LG5Td3WXMUcBDgokHFGymagJdtA0EMrdMI49iUi2DsuRaHhE5gJRSM40j4CWi4HUqEKeiYuA60YdAh7KqaK0s2g6DrL+vPTpN1hneoksC8wIavpc6GxFthzSYZrutR6q6M34WVGhacZ2FaiQ7uousz4mpAno4NCjTi6YXaWgPo24flrefWpY2eyKNfXnSpW1BAa8+sz7Fabtf089b7rmErmhRx2CV7GcHj+SucXrq1dWtuu/m/////ngAAcz7u4+Bmo8+7My5MExuCU0aEgw/EsweJYwOD4xbEESFMxMAk//vkZBMOaJ5dTZd3QAKqS0pJ7TwAXWVpOA5nCUt8sCeNvLG4w8DkxuAkRBEQE6ARmBxXmHispNYSOSAOwzOGIOgXA2M3CcBcgsEMKDL6J8hRQBhqAsyRgwzQFVQ4HOGGCmDVhiE0hrgYFBQAxZMmEAEAPBC0YiAmTOtRApQWZoyF6kCMPmWChAwsClMy5C7EFU0n+a+hsEDGnuGvIupKGyPe4DA2DIg3GawG3darTX6WMydL1ub2pIsNemB5CzaUSzOVODDtJuhbIz6D5i7IpqCnGdblqG+ReW59h7bsckdSUTtvdvLWUvl2oDvYYQNKovLsv/UK7ffb99fuCH75lBlmXSBy908apYtn3WcikIJEwAxAAAAHKlU5xkVgHLcHLDBloKglrDgAgAqptLJgzQlZngaw2wcY+jnFcFLAUjPN4wnSQGGSg2VCXUyFWe6Er48CpHSX4WE2ToYU8dh2v0G4x1csKJyUTE1KqHd3aWPe07FM36ixMQWqaJiO4S4hX8trOWIEf01LuSvktbfq9rv1x61tP/9Vr8QsX1/i9v8fWLWtuuKZ1v13jfp9b3iBe26/51ml4EoWK3IjMXbQxzYzfCKPekA/nBTPgdMUBYyGJjUBeMpGowCTjQNzYmtM4Y8diikzjATWYtp4+pLmY8Z/ZgLmdQBHzJCENFKZNjTxGKjMbxEpN8znHvlvhaCZZscGUVIKDgFMMjws8yUHgtIZOXrYgEEeWjXylwSALmw4XSR4WMwcLhfxWJwoYao6ydL8Py9K/29aA+72RNvHaaA28vldhuzBIblzmNaZKy1wpQ4kdgmTzMzXuU9SBJbOfPwHMT8WjGpfr5jHOxS0mGUsnaCgz7cuXse27PcO//ame991e1V+9vPvN65vn6wzx+7EHDANTQAMMCMQMRAxeN+dDniALERhAyYyBGuAwNQQg0Bw2ISUwY+MACjLXNwAWXJAzfIR/CgIAiCgoIILhkTR0ilqkbQFEEEgEYYCSoGoAw4wBE+mKoSjGIdcaEYkwuMCIwHAu+xoIMBQ6FjEFeOY6DdI67L6af8BxYPi+QA5KhWI9DKASkhw8HI+6eEcRRCClGdIdHAajc4LqCSwzjPBHLeoKNavZXwWXVs28ee77NbMuNwROPVaT1/0tuejjhHife5Cfdceca1Yyp3oLpXD15KpOnDuJtQvPUJc/EfuwJY2mWNqMITaMPz1Nh/UO4YcN9FHMVgUMLB/MHRPMzhwMXQJMYw7McQJMDhZMSBLBgLMPdMHBAVkmF4Zrois//vkZByP58BZTQO5e/LKC+nibwxuXwVRNA7p7ctnLybBvLH4GizMMGmjIyHFyaQUYMMoy+TT4Ez0tgFAhyApoNJCNwCEsAFHyMwOYeQwUTAHTEMsEkFCg5KW1FPoHHqUly03kFI8hIKgjdkZEwSAEGoM3W6gCZGpigsu1yoLWuSBlBIIUxHUumAuZVj0C6HapTWN0uDeqVpioXIgxhqs51chzU5owoFN1CsH7hz2wuT9BqxQKBgoqm9tb11mz3p9qgQ66itkekVx+Iu2abMCsFzYKvvbdZ42szUk3rc34/obxxcAAHMKDjRyQO0TnnEFEI6PkAMEABgpcaIOgYgFQMYEUUBoIAoCFgOUq8BLAVE/VASzzUxC4Ii5SaTkCJDMDQBmYGMzESEASFUAXFLkO7IlejIwaRCN/kI1zsYZEwJHdOZra/lXrlcJ2oZiUwOQTFbyDywnjkXA6fwAcCN4TOhxjxkV1bZ/U+XOodzMprORlSU6xs6M7xo1f+zXW4t6jer4Hm2X64731s99nI9rlottdm9l8bTm5BAqmi1hcvgXY41MwbNf6Lr0no/yNyUVOel7NLZhNRaDMpVUM/S/MNg8MJTWDk7MvDCMQgMMQwLMZhtMJyQMIwVNgcNqJA1Y1wsQoQKjNozOHHNsej4ZlDDCZ5njpfZEUy4Q2cAwAQRCAqZBwAlNl5QcmLWDxUdBBUOy8WAq5BIVL1hqYIKDMyAx5Vihw8CMOSUpnZwMGrjWiAIhokMBbE5ByAHIDUC9FdZD3EqcyXgl/HkS8ljOhavMIW4/2I4ibkLdokvDcax7uqmgemT8ZJhbjWOZvWl3WbDxeYFeYCuZ1M5oSpl0zVYbvGJ4yeaHJ5I0eZtcXlp7RoOGZyhP9Vln+ZZJnLFbPgn4ur2YqmGxFx2DwfWKGrXZmoKaMSmXpZjDiAtgoPzCDwxFFMGQAcUA4VMGADBjMxTEjl3nQaHXKmNAUw3CB84G2yFuU1C84B3NBo5wjewRCM9ZBOlLbLgpUEoKkDHCa6VgI7PwlO1WsJCp/yOidZajdGkx1zW+sy6I16PbD4ormaZ+0h52SIa+MMBMZJB0dvhkDxXJsqkEnoJq+ejiYmi8w4vnWiMsLRxptAtPeNDsfYj4zO4uOBOYd49WLVri7KzCfQrXj1ntv8G0tMf3ifef5iv0nJvM583y0z1VvwAAsxnBajSqO9O4I6P5T3NrPbNTzWHhTN3BXNNlTAJ7mQ52mHpNGNxcGBgDGL43H4Jh0M2dAz6o2EI4gc1dM9UM//vkZCCO6R5fS5Pd0FKbB1oSbwxcYRV9MC7p79L0LifNvCW5MhmuQmPEmJJnFcGdACRsmwGyXHnhLDABAfF6Fy4EIg54ZR2amkVDhdU1BUwCY2R8zBZAIDgYY4Gj5jRJmjZpwBiD5e0lYGBEjhVDAIIiAODEAJAITBYku1wHSVtWw7jV2mrcUEVCxtEhYJL8gEp4PK9ql7KVAnJTddF+FWq6WdFmeuC70ddBxGzteayyW1YbJAL6wMsWGH+ZjRyCCYdmbT+TOWM7dvQ7IY9LexeBnblUtnWJUEremX0E/uBnsqbkHeTFWVRqXy61/JXDlavBMGT9/uVaTRmnoZDS6+XZ93VpdEwAAslCDIYQO8zLxQxMoMrB0T05i95kAQkyrG3gWAyqBmoIklo4ZgKAlPRJgjXl8ETk5WjLseRxH5BBWsr2XTGXtavE1AYYEoOyuM0EJBgCACR0OiQcWVBsjQ3CYekKzLZ3XIIX9lc5zT7sfTDMbe6ytc/9iq5DHkc03n26QraR1hQbHHulpjVbDZDAeg3ruInrPJjTecOhR3WPVCbDxIYQXIdVLufTPGaTE0IxoMOAhMVgOMWiTMNk4MpiyMPAwMKAfEioMjQvMSxXMrSzMkQ5KrEMSGTHmfTnR5mVTm/RiEWYjULezCsTawzhrRkiEPWaiNMapMZNUCrAQLJDxmg5NZMQUAy9VAyAw1AoxBAeQoXAxUAjJpSpnRa1jDEDQFBkCgnHgiV48DYGLJEJqYyNNhNqHlzNLhumcBtkLy26WKwJIaZCC3oYQ8kTSZYnQ6i5SkOHoLgoRSXA3mguw+BbG1qP+0ZnQU1nJDKH+/mZILhRl2o4Ti9iMOcRFeyTwLxpJY8mNz01ilszRZsfyb8vi5xRstNbMf7mpAh4cK6m3LaDESAnX+AF2ZAJmtGBiwSFAYDFhlRsAQI0wMMoDkkC4xgAuBhdJdZiHIFKFkI4txQHJws/dhqIBGrEnUw5WIyAXIow7LpK4LWLERkQsTnRTUTL4KLIkRBx5O0lYdYeNVrbE4/L3HcN342HwCB8fU1kE4LK7rSBIpMjL6KCQoygokOFGIJWqQIHYZuK5Gp4Jz3qoxUQGOzJNVGpr/LYYnGnInY3GEm5RTxRBDyymP4ZeW4cgy0RwdKU24zqFpZOxOoATQoUjgENTLNkzQgfT7HIzdEACccCdHUH5uyiaeXmaIBgJieKIGQkAlFGOCIABjXYERwBAMlc4ADOjAQ4GJHpQW4ap5hHGBKFBz6EECgwODUB7xOdIUw3//vUZCwOJwlUTgu7yNTOqYnScwyYXZ1NMk7lj8pXKak1hiIpkxVBEJQYQDVC6zTAEmCqk5EQ1fgkKMkU7cE2SyUuSSS1WHXHI18L1VjqtTvMtLXOg5L+sOf+TtcZfqgiyw0vmZOy2tEZqDYE1Q25RSXItTwBbeWkivJ6Oz2MqrZ1K9+ekN6nx5Nd+1jy5jUx+tU7z8P5r/y1lz8ce85zPD//PX95yq1CQaYdstUAADGFxyZJWZkdAHZlmZpHRlkeAkQGGCOY8K5nkcjoyMiFFHgwkIVrlURhUDAwimPgMTBYwoFzDIHMpAQBCYEAhFYhMAmHkJeAIGbLIyq2hUKiJn0F2KZCoQ8xoeAwFsUGgEewkysRVVUiW6BqUS72DqoxJiKqDDYaa48BgMB+MzJICIkCyNfTTRAHZwueHCds+GtA1UqgM16wvacnUa0rLS+WX2W3b/ei1dzFJjvPts1Wznuf3y1Nmcr1az0wzrM7EWNEKSQgVwpTiUzzblwGMlgKNsViOH1hMinIMClqMeASEQamEIuGG5oGMgOmFgxmK4tAADzFwKywBIKVIwnAQxRBkyzzgJAKBrFgjxmgCtEWzSjdRXMwYwVDoCLlhmBMCFDzF1BSTGhCMTJGQaa6zlmQQIggZGZQ5gkgLUyWk8RUA0w0JyXrWDDaLmggOaLsKDF3VzzjWlUEW1MUiETW6qFuwvpaMXEkGI7CQA0dWxxJRKBE+V4Iw5kwVJy4mOh1TwgsBIZleMkGlDw7hWs3hZdKxKIuPLoq1/8vFSUXLVlYOmFjYqvnsE5W8V9Wzebu50mEnB5u7m2HSZABgQAAK7jERjZ8OPnTNVVeIA8SjLhqtWMX1Ygr559oBmNP1JxzCkAo9i0sBEdlVWIw7G6QaSOSg+kvaVSEJY6MnZMOQnvUhE0s889Bq29ndiSkHOfocJc8akzOqD7pmtuqHiQ4aeUPq5gROZeYHwL3hA4e2lxhyHRTFDGpfY6qVoHy6kzUPBh274syDPRi2RmfLn+IN1UA//vEZACOZYJW0BtPNUKGa1ozZeNuF+j9Nk5l68oaoCidl425AAu83xU3ig1lE6Pk5jI6wwuuImhnRRyyxoRgyMEAwHBUn0BQsTJgosPQcLlKwuggcGAF7LQMSKaEpQRovR+AYlSijPK8IGEaLaS4dQ+GRPmgXInKbJcP5nN4pWFTK6aGYi4iLl8bEfSNccMMOdvyt8y0yJxBSDDqzFU1IEHJcqjkj7oojzUkiWIg6VFyOCae9y9e5qI7MSL0pN0i3x0kF/zn/r/Mdlw2n00saq/IhwAAAu9dgAMM2QQOK3NXBwasKAefRNQzg0s/A5e1AGCZj1HRjRPJTn+ttCtgqxExz4SBSI1+aZzMj7Z+EpU6hjmU1qpzhKFIPHldwIs946uKHF4IciJe7+xnxstS4S5p6w7kWf9t1xIYUMZZL80yaD7Y/w4bG/pXXiZFCGdVDKrCYrk4NkeWWBZtYtHPwOdHOptwRhitNWG0xGLwSPDOoQMeIEwAKnXVlCxBfgN+MNUjmC6ClowgPMDigWBC/ZccMyLombCjcokYKAOXAkgKGDCxkF1S7acRjDKIrCkgKtyXA0akjcQ6qYvwtUAKJeEdTbWLAwAHyrNMu6GEwAIBsDHcSVmESxhbzVVyjUy4gsaqNyIn1mtb1YL5fMcCJ2FkV/gz6fUuxwp417v9Zratt5jdXYuNpkAtcGxCiCxvPx/sp09v/r/6EE72RBg5pRg5oZPFjnXQnmcABmUJSzHNYCmcqRJxXCcEljNa5HkZbtBErLkoatJjFUnl6IK8fzwly5iIFWbQ1IH4u1Er1SqVdI8bImnSui4FgVFAVclJlRjMoGYW2RcL8NujDaAJKkzXRmMSxgopOcDl/SzW6y4jRrGP+pL/S06fDePJYvxV//vEZAAOBZVNThOYS/J46CpXYYhsVUT5OG5hjYnYJOkphg2xAAHDoZ+MLigwzADaYKA4WVCVROYrFZnYylAUMSDUDAEaSAVDocI1omBQCTCUwbBpWFDyRM7JQQULGXaPXNwxoqZKE5ZKYYFAKlAIgeZmaXzEXPL2oxKzl8k1mmqbQe11sME07oyhpb+4tcjsw4rWoaqugzN3odadIIBma7xwzDo0PkqgsKkTUCNCyyk4UGKzr1VrXSeIN/6HfHqKLMXDPCtSVqqy/U4Rzq+4r5HM8Vt18Eg4ABBm/fRAgWcNTA7LSmoKAL+iLwtyZ2tJdowVD28qEAlmilCIYmDQbuLGDAvxGRfH09Wd6xo4IsVU7jtjlibCMUIIPRbtoulSb+4mmmpTrvV/rTCaiBANe5rS0SHkxKEV9B/6RSFnUFnIXhvcYkuM4Q9Ut/bf///QC8YXH5k5Qm8R8aIkAOZoADBhkfmAAmYHKhggQFBBMUAQyCHE/AMJg1anR5YHzHtqWoqD3BaiPIGsXfSuEUx4A1FClFJH1aBepdTfkTVHl7M4T7UOddNJpzjRFnyun4YEfiILhohJYXhQQzFesP3T94kDhxFLSFhFHZc7xcUkB1sxVMPPVXs/ay/ls2e5+cWnUUX/HV36RxVljkdiEysIQqN4Nq20mhf8nyAJAIAAE7wqcuSHZS1ILMHCCtDglerK4GhCt9MYhCIJOFaxYVxu8sLzhWWwLyuToeOmSqerlRJOl0DjiUSnkNsGBgAhHQLSzd7nR7wgfuGBOjmROxmnIwUE1wIHFpofPQGcafmHHkQV/B2PK4FaxCSI1drHplxaAABewIXg+5ouCcmp6ViM6S4klTQuWshOVeULiSbkUWo0uy4CXz9OgvRbqqzZVjj+//u0RBgGZAFEURsMNSKGiUonaYOoT5j9Quy8zYn3JChNl43xTx7EErnYcnYYvCKFINDAuKWx6JxwsaQgVxJJNx5+vqerqCS0D/bZTxu+mcuiV558+RlNbvGdn7fJeMoCkpJLslzXfk6L1ZSXmqQtKaYSp9KIAAAJ3BGYE0zTFzq3RgmOCh0AIwIVFluFO+rRjKBCFr4TaUoawkQtZb6/YCaYzWkc5ubxbCsrh7ARykeqx6LiI+sB4vFUHhLL6Iu4PA83W3+8r3ID59955vMtuUsBhHB1ZkLcmOmXwdRZAjHMiXKDWiTcA64l5IK2lLXWHCK08HmhXRG5uUCFTA6aTSqN4EYxH6gcCChwEmFTWhlwlN0PHzSuOAnQhzgiC9KQu4bDw2IkrMJ8dw42BVKfI6EkdT1JKKKyum1hVkFDUUq55STCC5SBkzeSiDcgxBJX0+VFG6pUFYb5y3hoiWycb/fke5jdLr08879Dfq5Q93sjQ+L4m5+UoTwO9kx3DM4DTgu2PeIAy1Ssb/prucvxpqbyODqOke6uD+HCaJhHCSwTtkcy/M5FEuftaOVZcFtRbOBSVfhhCvk+Z6p6Oywk8tK6aSyezAZIoZTYMriI5miBTk4inE1kUhYYyeKgotiyh0Z43lkx7kc//KqSBIHUwYZWvdtS1QAAS6DEQoEHxk00dA1i3GHAKegXHDIA0xENBIKBQAaEC75d4ZBWXggDMHAGcvoj8vxjxdRVIRh5bBliUqwzqofNPT4Z4uxdyiUX//ukZCUGJNRGTxtpHqJlRAoWYywMEoT3PO3hi8mND6hJl7ErUUnnsemENGhtXrT30feHGTAbDcRMSLEY3hAGwP0SERGhVQoFJ2taZDKLmPCZpqSKM2YO3kxlMGLQo3FxZhi4SkvxmKGb0zHNO+70RMOMpd/AYAAPhKAo+dgZwqCIhA9h7WYZS8ZgrxOtsr7KKQOs4Wl85NEZaLBkkDw0Dqggh2gEZa2iGkpnx8VC7Q6Oyo4OkB0EgcHaxYX7Wtdlg6KLBsFh40i5Knwzc4SkGrT3OYdChLRI7KBA5gYotHRNhiKuaA2GbIgIHUcxoVARGYIHmGiosIGZKxW+WmCjiVmXMzVtYgX+QyeJQFmkFRF2YbkCk2mrqRBUk464mVL6aFeaxDagTnOEz1yIdvRcYMYhnp2XKnSuBeqd7UiRqPe9rIrXl79WzuzOMUlktwt1Pe7zj7WYq7TGfrRmvf8S9h0pvYTqVAhrXmnojvX6NEOkKpkHGNOYZrAGJLdZYucrwmiVFiPo5F0fhUXLVqL8UR5Jw0J7bLZ6dnKTGTkqhaWTIr4fCCQR0HIGyc0Wk+r6TqtPswSVmaPzyFaev/knRTWklq7ZalZjNX0bemj/kx/+KgAGw18MjCBhOHCMyQSD//u0ZAcOJMZGTxOMRpZiQ/ozYYVeU1kFPG3hi8lxD6kph6RwDJsMRiAwKFiECBg0MEhNEQSCgyEXiqyxhCg0SZ8mJKVEC58QQCDwHLAECAAwBhpeuXzLs11ZGspBtLbgmJFIFHgGzmfdtsEAssfWXAGcPR1QixY6MxLSMQNnajTg951ehL7hQayHHkPNw91SfYxFYmuCJe+h1wrtHTy/mZ6drPXSGykLQPPKSJfsJAABe4R0KpzGof8rtpzsLmd94LsyTvLiWoQlkebEYsmdD02H5ItZOH0zSiTMSISq+OKVSuNEJfiMrtA06zPF9bHShe+XnzUv71d6zg5KAfy09hZC7tkzauV1ZWVY92O/f7P9KlAVQRkYNzfDSac3EeMpYwwlMkRTLhMcDDAgxGQHWCoC9icxMBWpJIrCkmHAPJEBjTkQhb6KZGBMJ9GsGILIaqI7/IqoC3kfZU7dpt9HRZI4kTd1eDuToZCe4nVkUuHYcPle5YS5j68mNVhVqX7xvtmcL67afX2mo3vcZpHdYh5Wadb4fz9jfr05+Z3TkwXjuuPc2mjkVJ/+rnUBIAD3BKBRct8ZYCsUqFH6CpMZYTw6xvFwka2s4k2uATJkZQVFig8iXTNyFQnaLEYyXaYfAe16BKn+eyaUZktdJpJ4MtPvAdHqMzgEefc+VUVLmAzD6FvUXj71GAAAFcDiQQ0V7OLEzmhkyUoCJMWGRUCbcwg1SkxBIkYMBr6SpdgRCLSi6Y6ArwLKEQK1sIKF2ATF//ukZBwOZL1BTxtvNNJhxjonYYN8EfULPm2weIGGDuiNh7ERgEYDmiENNACfJ4wknGAONMKMdpbkkTlpVxWKl+zGOpCVdaOBPxkNfrtdsz6HpWVaJHUNdSM24TA0wa8k5lOz7ioudkg2NLO3x8r9tg5TU1pZ9o3aHO3FgskMB5Ow2v/QoAAAXcFzCqAsEea1pM5uqcEpZ4z+H4y48NzUZXOfwFQNoyMjOmUJctNFxwIJIss0mqy2eD0dVNlq+riRZBV19Un+tMx9TPKEd7nlnl9SU/N7DMVYcMmLZ2kkJqdVCltt/cXeDJGUyA5NSFjhV8RhQwEIQhQZMYAjDw8WB0Oq2GbpehUKawFwaH2QqAwcPAxQClziEBcVbQACXoFAdOtkSk1il6IOhhST/0LlS1rwWlZKXS2HxDUpjxg3EdYTikrKo1LitGsSxn/Nx0zmoXGYaOYzqZqznqCVMnK5wnMjX4SbLVqEx3MxKpGwsATQkdGXky7xFFWk3iQglhLchCh6jarAScT0dJBo7SeY6im2eJxoWNrBLLDSeFKajwTEEjhwJMS430QQ+0+OCQV9RO+77WuV6NOaC2vS7upuNrbuFda8/l//wuozXhDdfy8Nql+kv+5aAAAV4MgdTfiE//u0ZASOZIs+zxtpHpJmxFoXYeZsD3TvQmywdonxGmgNp5mxYhThzIxc7BzyugGAZZQFB7AFNkSWoorgYbgFAQFgEu2XffJOIICXNS+W8uYIAVOleJFpiK5WO/apk93mZo476Lmca1MLltxl3HRf6JkigJiAEYIG3KlQwdNB9TEFrHcgmoGQVQcg5apLPAlC4r5WItaZIhh46h6akC5Ag9YiA8cj6adPAe97v2IAAABXCADM01rENSjbZEf1tJlLXUuaClQgo3r6Op4I3DEUi5Q4vjanWC7grEgpCUIjJvwE0uT8ZS2FIaL1TPcvVWw7szlj9/Rypr4ow96huwg0yag8wgMDggZjDxxDmlABSq8sqgaXeA7A5YgVUdFAaKtZUYNFKoql68V5jIKiT8wLERIJsbuMCVof1gCnTL4TYdBVJY0w+EBrLU+6PBiA4SGh4Q7lyyosHZULFjtxs4SYZHd3aA0FDGFeoPLdHIIpEalDar4FSimBOkUzOMzksgkvb6Y975OZPLrNysbd/f5wy8NwMYbMg8BRA86AVCgY+MjSZEvVBMIAg6IdJZi5dvgJE0hcxCyXBdocQxVxSjgrT1dG6lDgI8qzFGKT1Gi6n0XmMjly5pi6ZpoDgYKiklXO+D6oyHbbqGJfay8r+oeXlL+QVUWXx0/Q7pMJ7vkZ8Xv2HQe8VZFS1avy2gAAVeDalDSfx2UThDFrhQMTA1RWQyK0dTBJdB5PkuSXuRsTaL3ssXIFwhEGWBhMRUdTFeVw//u0ZBqOxC9JT5tJHpBupGoTZexmU7DTNm3lLcmHEOhNnDBIYFWWspzC4DL3+wf59XZdNlLU34isFQ9AkYkukIwQTVo2IWlDi8cbTTXMUpK2IiQEkoSuaJv09zHPalkRNz7+T5GhnlwynWPmDkf6IdMnb3IWAAS9wOGSUz+ToiMuMQCLKAwaqbB46gyAoUvYYJmwpsnj+wxjvOYcSvJAFS4H68vaF9CeIhEusw6HQOhiP22IzpUPtfXzFz2PW6X+vjUSEj4rAGOKUdO+MM7m5v/5+V7BP0zFzDTnji97m/7/2v+gXgbrMmYKxrBmZtVGvOwRIAYeFBAlSS84XEgCDgQEJhwaHDVMBV4VUMO5AUAhm0LfhVIBPLDrdERSVIFPQiChinQkCUCIzhBYgBFRh4lr7DGRIvs6xj8zGm5MlUCh7Dilb7RZnrd4Yc964baKKGgJBVhkBYSuJYrjLLWpoYWv7jTSes9LJMZN3Yf9bjFbAsrbCfLesDSpyWjZ7WytOwAAXeE9hCIZQ5qbhxRqtRZgDBSPiYKwDjoWR5DoQ2w7fOwsJysvGpmHiAr06u0eyek84QWxMD0f0bI+3JxYXuPqnOjdh713Y2I0E70oQR2FWCoEAjGJc4R3HRiy+9uhXimuAABdwAyszyYVkNsbiCPSwcWMGVXsGAWgHFAQo5ZBS0GFrjo4mVACWy04Y5Gws2JRlSRDT3MU3oxCaCVKVNnrUuS+ae6qbtK7B2Li2aRtDqbDUOY7PNmTpcJBf85I//ukZC6G5I9AzhtYYnJmJhoDZYJuUPUlOu0weIHLmKeNl424UGpPPVMSRcn3T79fU5MFm9rV/vmdLr973hUMd/fNWOptbzkudv7LEKy4rFW/whmCETu//fgAAL3EwYS4PTNAJKtLis0CA03oJn/d9Yg/Qj6GD5GJgtCPZDsorVZ4uLJIPihYvL3WEau4wLtEHDsv0ZYZUQ0Zr692zIK6KyOUpnse+626rFgv5p/1g30ip2cL47rlWBtf/zfO93oQq8HWUGudGWBgYUaROWSSlWcSCCqLAIQzRxJdKwsymkOB1jpFrAIsKriyZHJm6W7CFLRYVbeVPtdaOigzg1VA1Pxi2wBwpIQTEGiwOlkJPYIqfjag+QYj98waM5RMQxZXKNPgnEmwoohmicYc0PLYzj5lCp59KdbGkRzyy2JdD8nxYdjc/FiZVwJEgfKIRhfcSMCGVdqLpLBYswUR4oOCbrGxAXYCwhZzklJGTQvr5U7X1QspNycSVng/UUx+J08V2W0f+zkgsyWqtKtyV6+4qtqWY0CJfEM4cQtiipshvu6xCrn6USDrWqdIopHSoiGF0JPixm6ObvXaugAAXeBNAMCUAAOGDBhUCzBBAoGTCwYUFFiGJjym4EARCBhcKRzS//u0ZBMG5GU9TxtsNhJtI/oDZeNsUe0ZOO08dQGlFSdJlhqapEIIztL9ZsWaQsOh+4SOLrPwkwq9vEm1AnBTqWOuN8X0Zc+j7ysIhxTl8lFsnnzKzjSxJnCTEhWHyuKA1IpC4vkE2wlG7+i+aVBaUl4hjTrahEfHK/Z4fyptKEWni/ovxbr3PP7VMAAC7wtgxyzJnN0Y6ySJkgBEIwNMFSndLktu09xDcL2yjQbR1wDhcCRuCiWRNkigVcfp5xHOhVE2VDpOqzu0gZS2pYqImhQBD2wVgyjcJW4GvnYJ8ov9i0wybSpI3bPty43LnKW//6b+1Kdbt+xApwJODaFD7kDUODjGwE5QoRbCOQkuU3AxoxIQkAgpgXWR2eBgCRAcDY24RCEHgS2DBgU6n0hJIgXbkAVINFgnQHyH8XchJpGcF6VBlE5N9cH4rVC2E0jSJaMyxDgTjMq6XnhK1Owp313bvUSkoE74URyzKEqKpajZveTz8zzeZR/LJCY8+wEFCMVX3jkgZwwOQDDxCUEoqCyddKGaciNkLQ7p0IDEyRYGRLTZVE2ML9fUYBaS/DDmrMfW8SB+WAiOpWoCxcGQ4joNgPDmDomH1iIRTMwecL6tpadMxZI3v7l9x0ba/jdJhMky9Cgq5cPGziNACUuY4pUAAF7g6dsBLWYCWtYKxMHNKbxQKp3mAjYOPxGDpLA4NSYQ0IQYAASQKZ7GFBVoMHQhQmIGpPl3BAAJgOC6iW6ckWT4Urftoj6v63CfBiBs//ukZCeOZLY/zhtsNiJt5pnnYeheEoUfNm2weIlqDygNh7B4OBxA8wIA+GQ9j4IyYQjApiGsPTw4utH5W8qgmjkduPCcSqcpsh2fJ94yHlUSq36mfJfZOw1Jmm1ydXZLhCaklZT50bwu5u5cEAAAUmBVYYznqKaoQl+10J3qwhDUGmBIMaA1wlKycYmUgy0ohrkkFYULwhBkKk7T9JwXVkVFnM4kPL0jCBK1Gtheki5JxauCZ4tYoLHwj9HL6X0syzQPbvnV/a2tkIFiaJOjNE8DPko0cz/2f2BXgxcSNcMgeUGJIRpJEYOFmEAIBFjOxZWAHAA8LmFkrSAEKl6gaBgALb5rS8UfACMAoFTPuNIT3GgFfrJnALnKdP+yWNsJWk6ThMPVVhkPBYVS2BUdx+UvCO4nJg/oisF7LLqS4iuHRri6lVS57how6v1uZZi6TkOCQzLpEsuefeh5IpU0yz7coRnhwct4rCIX5i5cvcMTQHCRgN8CwSqMfxIDbLCkU8GpVpWKwymAnBir6kWk8rRIR4UiWYBOctHJEsjuPmrBFuX3lh/Zh9R0X+1MIBBdQ0Vi1kRB9qS+s8oDJr9SVvVfUXa19f7K1QAAFcDjQ85M2OuBjVWsw9rMlPjFAwyI//u0ZAuO5Tw8zRt5YvJdpGniZexMlI1FNm3lDcGbEueNlg6YRGk4yQhM8LDFiYyJh7AMlM/04YxUQxTQEAF1UsTVNM1s4wzpVPOEMwdQdJCoIkkYpYke27WEqy55a9pwQAYwEcUQcBSxuKgDHYXGZxjoFRoVAIFg9jsiEsIhEQlpmtYVryWvxel48XO6w1Q6Y5q3W+ZuqmFht1uF+f/5/dmfntpseSolYzd+uvVujddin8faYABgFU2eBgwnONHJhphuOPCpBFACdNM0hywn4uBxkrDeQtlUSIE4RSqH+CjPNSpMqnJ0QQPlormy0JHCmNUZJKw4ka2FvlzbNqQpYqOQzmPKHnzgog5pY56k1X30TCf4OROzj/w2FBNZQDHVQ2UUMOCwM/GUkYyLBweKhJZ4wkJWGR/CpTWDPaCRgKozEjDAAZkFihppQmOEHHrGUzT1JgkGWKvHKXoX2vVgLHHwjcSUQW6rlqLRlE5dcbpE4PcKfibyzz9P9QA1CACY48kOaOB4P0HCh4uYOEEOWeJFhHGk8aGujnukrCJUaN6kNaoWrjcUjvvv2WpdoTqoHtEP/8XA1O0EJ6SQyeI4EsE0FBzFBIjxEYrAxCSypssNxV3JcMiSiH6ZpaCddawqhaSb7COWCoYrx6aLRuPSEDiorKllxpW1ZLStKatPWpFXq461Ut645gDBgDPe0GiSEiBohesluRQXTC9fepUAAB3hMk2IXOXpzhpk4ImGooeFTDgoy0mBwYYRjxyYItoC//u0ZBEGZHYzzZt4YnJ1ZBnDZeZsU41FNU3gzcGpHme1hgmwQQ2b9MUuoPHeNg6AaYSgBi091fAUMHLCrIUcX26sZdBO9YkRUYftUsyDcQxQdmZmXyqVhiyWjwzPCb56Q1FDtq7J481YrG3t5Ray9mfadrPzNf5/o3XdYC0AxbR/lmcpB5i+8bXu3H9rPJ/6XAAAdwSdQmnGsc60BFtEFghIdCOAksyEGAR13i5w9YVL4SU3UchpSmWSlLiauxdRJTfPFSClMUNCC3uJykHSamIMeiiLGd6PSyHpWIpCNBHC6fmbilYkwhQJ+X/vv5cQlUyXztD902yxi78VP/Lvnfw//eazbgECe4OUYjVAY3VmPclzPjoyYKHjEGjg6BmDAIjKB4NCxAKiwNGAV0zUIGDIFB3OXKoaQAQaEiqcrjeFTdt1fIrMqEBEBTQVlr6a+58pgfb3wp73daS3RwWJvlFHehxpOEdo5RB8cuKTOF2RsgYTDHFSiCEmzDu36T0miynVC2uDe84zfP+79ja13eaj4f5eWr7lr/ZprNf5rXe+sKAEAU/Ch4jSQSM8DG0iuL/XuzFOlQdojVW5J1AKEQeBwoJapNCyOhyOAJh4fxlqrAgtjIPTssqT8fTIcFx0scPqvCwAOGILEZSM3vV1ar3RLPzFospSk3R+0vyMVw5DQgNHHn+sCLNdF65VAABe4OmKzTzg+BwOtdDYVBiRUE0rhQiGQUGBQKEBwPXogsW7HXnE4PCd1iwB5QFG0kFG//u0ZBmO5OJSzJt4Q3BwRTnDaeNeExT3MG3lK8mXkKdNjLBgF7Ys5gxRdw29SHLUWlqMKfCgkkfY04sNvyo9EZVDcMxF+px9HFhmPOw89SflsscEUEEwHhEOOpRqQcIQxxQhRrnjBxEvZbuOVcfUSdNb6zNTU2xdVpcpN3B8W/p+M/i4Qq5KP+avmzspAAAZuEBIVPmk1oCjWIkqHnMGPQjAACXI1AUgCMQU3jXbEIIQpkKfniVq4Q8eZtnMSFqRZIU9HS6UKVVF6OYWJ4snEpH7ctO3F+BBh3GV82wjUgeXuTQvuLfSF8kEECrBO8+y1oDF0Cx03cvOwuBqVpDuA8emoD5jcuYIvHZogBQC9QqDmOnpsggIxECAYUwIolVhcEdDIgWYqiFvUVRAEX8EKQUOUm4o0EtwqNMoWARqL7YIOlp1ptZjT0IpNLTHZ9Ik9JmbljYZCCAPEQIoxIUaFBcH7sQgkiA4lRtTl05OjLpNbvRLX4e7rJ1GJVm3sbKNL+D/u1cN1pcqbE9zEP3/iza46t6onRl4kBE4+Vfo5hWhLICxKW4Yc0lYyhS400BCLhECMxTxjukCQ9Px6JQnHSAdD0SRxMjV9UPpMZKhIHcSRxPTEjNKTG/dGlX5Zq7OCA8LPiQ3c0YRuQTU0VIr1LO9n7RptaHGo5rVlQACpvhA6htWFkgwdkMZEDGDMCCAGKjMxYKkRgJgYOOAUQAxKk4WYnwhYBRKioDhZ9VYmcqLoPFlEAoyALxMCBxEAQGp//ukZCIM5OdSTJtsHqBkg7nTYeZqE41LMG3gzcF4DidNh7Do+A0xqihaesbYO87/tKnW9jTQZNSXLTwiqgVjqvHk0KRVPH3n4NcujSHzf2r9HthWwvfVnpX5sHopgIrpxiPpTbR9ZrqjaaI7Re5u5tg747F5Um3L6FH/9dwAAc3AXKvIPUI+FsEe1a2IRMZCpi+6kVdUk78zxTFg7U4UBsJx4c0A6XjExt0qoP9rTjKrEY1KBOBxxEcAcuCoIEp5xQOCkoeJGlrFSBDUkytDEbPvqxefYkWPgYaWekRtJpHigAALuAEGzBwA4dcMgbjBkcCiAiIQaUhiGPHwkfmcAo4IDosMkBgaXhBIhsgy5VUDLE2CM7akA4uzlQguqkEWpVyjSNPUtJTO7FECmZvwsWNL8ZhWhxnTImvyiHrrX/tU8POzWrv7dGBAIMDkXO2rk9ZAhp8xWH/74l9RT7n7klpTdF7717iHvPv3v8+bLd2t3fzXnX3//J+zf9titU3CPokQGSFtncoVA9Be8kq2EyNhCRgIfVNI1Fk7IMuEWzIaJSdXSyGZHY5jYG8Rg1cwHk+YJKsimaNfAtgvDCCoLBdQ04eGOWSig1zuXNHhUVzXsp/xUKOEEetW97UAAF3A//u0ZAIOZN1Py5tYG/JiY/nTawwYE2TzMG3gb8mVD2cdhhpYzK00Ag9yIwYk3AY148xAM8NFG0KOgKYMELNsYLyI8pNDoAQgR2A6kq4GKglocMSaOGBAAwcQTGIRJhRgAmU0WCVgGgCwolVYgzBg0bZXH2JusxFq7ktwYrSOFMSxw6Shno/E6lSDpbNUWEp5y7WyrBXxQmk5LF9fYMDMINDRpLyshaZQ+/whVy9tFMlGGU0o1P+ZkSg13zgAB3YIIpGDCJwiYQZFew4pKLNPlhslYM0wfCAE1nSG8IQlFRsfwkkxHURDA8Ek/JojtnZBO4j1lpacOKznDbI1v2ii2YAMbKXig0sFF3uExGUAk00VcG1oaG9h2pd/panfmE7gaGOhUPMchzOSpIMDDA8DmLBJMJmSAgEIQUsmJAJhgu5RVMwAFg4BPSS6AASVVLqGRLBjIC54+BgxEpJcvsyMKBS6Q8TIawlG/y+IpQTEPvot5jbgSqLy5fz1supZRAEH0VNHHll09jJYzqvTZUV+lwuW0Rx8CChhwGcRhyqYg+JDVpcyPisNBjUC1X+LW7fAkHJk9LBzTlNtBC7hGQPygHETjHRPOKFRBZlmyvE1GhtIbE8TgL7k8dZ2yltGaygtlwexaHCItiApZOzEyInGY72CUGwMyqOix0vkyApr5wS6jjDYWH9f+MKqCBQCH1k0DzzTCi1nDbM08XhJbq0KAACm4MwNzNGEwUCM5XQlKMkFwIBAEdUpFAUmGTHhsw4Y//u0ZBCO5N5GzJt5Q3JjxmmzYYK0EtEbMG2kfEGSj+dNhg2wMDASILTqHQS4yIxzCF8i0gXHDhBptIIkNZCCAoiHLoAX1L5t+hJgFUinUDroUflLgRyPtZfx3cZVjUajHJx7tQ/F8KLKXhMUJLExYjjCR18wSDdioiz4KENm5uh1wUrErQ7W6e792v4v4W5797SO7ktGZUoW4Bpm9o+sAAG0BkALE7IisjeHFS3L5IIggSZaI0gaIhoTBR6e183aUXb5MiWLX5Tx+VOu0G1B8ZZk44yasbj0RQj4QBxD7njFBXonTlfSv36beIRgSsxFv3M38xPUc0yoLFEizVt99yFxRO4GcBBryoHg5g/gKRIsSggaAoQCB0EEadhqoyk+MjhixQgkIjoSDDAAQVBEGSQHYZHVSxUGkqt+QYBNNbVKFPIWAmYr9da66SpnLWc0eUNIVttwbI3RcR+3cgyhXnOxLdK5duuYAyQlExOSoO8obh0SiFZJWCzmJoX5Tejjx4HiXnTafOuf3OfDhnT+GugdYpTNKfItFnfxBzanBBStAEX4R/aatNAMuxlqol+IgHIWAmUAbhSJgAwYDSRYCOQXCoVPPhEl5EcwL0xoce4SoD4dGU4iAJOIHYnQEKGi7TCAKsNMKuB06sRPIkzA5x3k8lRBFymudRTQ2zDVAABdoO5KzfyQBHBgZQakbExIYsDmOk6QxADmYACEgsDoFATDiE2PMj2VGeyJ+IHiYgGwLJiySXKtUyYno7hF3oaw//ukZCEORLMxy5t4M3Jlw6nTYexYEr0nMG1hDcGukCbdhmJQIVr8Epq4am9C4oIa4vxnlI9jtrxYemuy145iDY11yIcljsPTEaImMK2inOnuGBIxyHP0ijtZFZVMWyFgYHjhfJa6+U0wE+oBqzfZBVQm27pLXjUNQABd/EOqUAIIHmXFDAz5fJQcv8267xP20Q5PSoY2G/FPUnrE0XKFSrhPF1CghLp+Eq4zPLn8ZsTjgfV4mDoFC04cvDrIIgudEZkwHg0gaCSyDBQUCOxE8UU9gwpelZGtEA1bl7PLu3Y+IY1xkyj0/aE2hliYgIE1wXGmEXQehOEI4CBEARLYv+RYP3VMUGWzhRICgJHWGaULMQeEol6krVdKBvG/T0MXXlDyqL8siS8rKZtBa018BIHzL8i1O8FBuXy2mw3m/4hjRQspJkYkqKZAoUD5p1mnjA5JSHtygkcg2r4F+OeT/+on+Zr0rvv9b4arjx4Pxa+uY//vBAACmwa8D4hShr6AzI8Aq6mtIpi11nKXLXGItyWFZ215pd9l5eKU2x+F5KBwLTAO1CwinK41JBgTGTVt9aGJxl1C05Exe+NJLq1mXWeZ42KwQATsOOOiI6ybygQbaL68XaA0sIpCa7SOJP9i//u0ZAAMxM5QTJtpFqBqBTnDYSLCEpTvMG1hi8mtGCcNhg6RAALm/N+BTU+Qxs/OgITIkQaJDIwQw8lAocAjEdA0F1qmBgQqKgQJLaFlxIWa2WvLQkQBTI3r0EYCkyonACwyLMOSVN5fTpNDTCVLF3vZfJoW3Vlcvgto0ucWGQHMEALPRECbQ8uISeMWFiWJVuKt0s5loSJUVpRpaPT7AcowArmzNLu6PZCXjy2VlZDSFX+rbMX1HO8Z63f/qAALu4TvRxQvMbBUokhiqm8ogNTBrTmI3q+d2VtQTFctuK5oTIZzGNQVGnEjr9RmDo1E6vGxtUsXJZPIkCqTYIhwsuWUO4tC5JwuTPO+7pQ0gUYatjR7zramyD4rQ4maawA0jRClHXOKEqAAArcD7Myfac2gBLxshQVIgZunoYEKaFWY5AocNBCNjgi40TDWpguwJNBvhbjhIsJiwlOuLFvYmhMJTl3nRYAYIFnBpUNPdZdByGsQS0Kel0LhyBJSCZZWrVaEJ6EuN3tcWU1GugnKZ90jvHlkFja3o063buMTpaycrmK79a5e/VrubLmlr48SHrX+0m1OJmv57B1agACV/CH5QGHWAJbCybKPIYBIBCNEWILoaJBDkrzbnZUVeGH4ZxrR6XrgpjNYiPXl41gfNTXx6aORHUqvYWvWXi1dardTchCiwgBlr1kzpxT/yIuB+ONI+p/+58905YcpNnv89SSdXxk29nydAAAUoXKbTImcKB3hIYATmAjBjYAYcnGR//u0ZAwOZRRIyxt5G/JbY4nTYY9oE8zPKm5li8mXj+cpl5mooJgZi4JpA4ZIPmAgIcMGdh6ZRkoEbpQADCABG0ATTVUHvzQXCCk8lwDS4XGLImOAXhQ8KgxEMdCKV6Qih84go/UMupDa1n5ak8q2WsQ+8MupoLfN1q9t3YrA3Zypb1Znpq7UvynEbBgjSii9jXhI0pqTWkR5X8iicp+Rmth8yX3ydUDvCcvUTmv30AAK7CUgQbyMPSyTidaSOo7a2rkuburt5QpDYGZMVmRUJweg1GgkD0XkuLSo4W0MKZSNcCJEXoUOViltrPvEE6gKASxE0WTQlrx0yxBcy97VqudXPpoe+lXbytIcoNGi00WBTWb4PDHIJUBkMwhYEmNA6GM01CQDEpxBgNAxpiSHGQMtsZBthsIFFZijFzBuEaJKEAeACoCVUSFdgxjyYAFDF10uU7l9FzlUmWvukyy10VLG4p9MweZTFnT0KNLTYcB6MyUSTAUWGFUZ7sB3V5MnW3dd62OfS3VmuVnZs2oe62s58pnvi0ULCFZ0kuTX9MxLL/WBn5cb3wDBX8EojFQEUZsKMhEyCgztVas0tgivC+bK1Io9lRg62QoVMpaQidzLRlrKqQ1qma8Np6vXyjerl0eBMlQmwGdbFoury54u5YFGWJ32Lx4HhMkZGFUKmVBtJ4hOCVxDIKYtZ4UetqoAAKWwUETSV8yQHBEkdYehgaXfKwtthY3L2AAXMJFkj0viybMz2UIepKBgeNHYKAUt//u0ZBiOxIg0S5t4M3Brw/mzZelqU6VLLG3gb8GEEOaNlhqQT1SuBaGwnUwMUDBJqFq33cYtOreocpq/a1Y1CV4t3U/ArWHTjjhPZGpqzPx2RQyziS00gHgbEArLiG195qRS2ws894aq7+h2R8nmocZWcQSEtyBAgepIoVVXJa8DW//oABL34ISlwnUCYpqjD7IPB1AsKgUhyVEnTaSNdiYq5Uu0KOR4Oom6vTGkmhjq60eZcF5GUholEQpD0oQyEonbVSI3KKvIzl0jmuXcSqfNHRAF3/bmrfzd9vf83bW7a+m1CnuqJlnG86cs/YP0y0GxkoUiTzwUJTzmFQvIYYUmIQRg7SIg4ZBCsBIAAKBD4F8DPwRXghODAuiBUnJyB4HtLxZgjkROMYykBWALsEtsnRtURUFa7SpewUzpcr8PzLVhXvZS/tPAz/PPHqaGn9pLUal8vo4Yuy+3uxlSaw1u0BsgUOECK/LmRlihUD5URtUEVCN4UjEE2GqlqGfK2EmcOTKLU9jpHk2vjgABS0IByIcJZAwpgUjAxc4uu0FQF2Ell9q1uI0l/JI3FxogumKw83z9VFy1oCL5XCWgtFJJWDOIvCS646tXtlMlJGPUs5ImsdtNbYmHyvjEObf1ZJO6g6pNz20JZT+sjA0AAGXAoRDylg4WLMaUAaSERUgBMbOTNCocGR4ZJl00EeMOFjEh8x0zN8W+FYjIXSvBC5ZoChmAMDi1eqOCx6cKwZaUmFKAV9mSAgOKEGdsoSja//ukZCkOVSxRypt5Q3BjI+mjYelMFHzrKG3lK8F7jmbVh7Cw0n8v6cb9g7xSVYtR7ohLctPhCn6gKPZ8tPgqB4IjxgjmCcRBxxNkmm40bE3czJPni5BbRZ1VxHaTULX1NO8PcZi3t9zYpIgEHTFQr1rRFRBHWVSwAArsEdTg4GgBJR87SnDRCUDGVkwC9JSYqOPQb6+dLKGpJ6SFWGmbZaRd2N5BRW1mTy0A2XIwTQuUJHkJfRDOfXuW9Ka5wBFXtLY0LmSBLzQiSNA4fL3E9oTYkWfaLaHrP1yZcgOCCDdaYMAjK0o3KHMjVTNggoWQh8M6CBwlFCw+vz4LNcQDYnIgAoRGuKQL0DHiL2ZjggCGQzVRFwUSC9oQ2hJS6DAUAgcGhguVcSH4OLgBG9isJiT9vVKWqq1OmKg1MkAGAwEgUPEo0FZwaIFGk4wYR80uW9to4IdYuKS8a7jbR6GQyWyzWcl9U3thWgKCU3FwTWLBE+FqYHPpFRPCn////oECsAWwARi3yCgjOfLILshwmRIlItIe5vmwpCRshsn8aJcqmIQxk0yQoAM+OJ4UiK2PY4o6UIjqEy+peysEGvCwdB956WvMhlKLb4sCKRqi88/au3e4WqjZVCp8MMMiigAA//u0ZAEORPcySht5S3JkI1m6YelKElTLLm3lK8mGGWcphImwHIDRE84guMfDjcKs2YEEaGBhYxcgC40ZwuDxcYMLBgQ1McDCjUKNGQmGLhSgHDAkJCIy2hY0CEm44FDCYUs2XUJnVaBJlpapGFr1h1UaVavEcFhmlsDRKZ8lA2NgbuMMiMddtj0DS9vn/j8TiRoBi6K1xolENS+3JCxi2SvYS26yMUa0HKFxcOcj50vm5vryUImrNJJ+O2dGf99RugYgAAAVdwtMQlITmuoEGOAQDt+XBRfTqoIOc48zaP5IGYh1DkTrhCYEIShXq5gqeQCRCdgFyJptFjD3NFiVZTEhMQBkCCwDLD1Oe21qPAKUsMvmiQvFZxzbac694pHi4uXYRSsy4GumwJeDTZQyA1NpMzIhIDHQXIzLhIaBjJQMLBQ7QKjDpIsIYy4EFLhozlgdizTl9gJEzoQSI4Awcj4RDIPJ8SBzZKOhpNNMlEFKA0CnkwYe41qSZvjAMsUHwTOyBBkkBMRzhZF26ksuhqTDVttJQxa81vLnnnmw61ITKYKfhQ9AjUb5a/aMfafkKFB0t0rvH4wAAAB78NNIRl/CREYglmi0kxFgKzIVO36a9ENLphEQAueDA4cAiRMHCaS8FWwuMJpL9CumhmjmsnkAgGc6qy70a++Qmrp51ovxJnMQWSFmmSagbW0APtZdOsVbRUHWuIF1VQAAXIDKZY0dFP0wzubAwEmMPLDLyIWQQIRG6lJhI0ASYGihmYKY//u0ZBMORQxEyht5G/Bcw0mzYew6FDjrKG5kzclekmddhglwOBDxWBh8CiDbhU8KwmWKdAh3jGQkYAqMAUKX+gHMY0SGMBMtwYgQsy8zPCY9rTDU31pMkUqZoxCXtPhmvGJ5drrxtc3XWgqZh6pYtxunl0WluFPjdopbnQjAVMchDRiogCeBUoga4GTfNpVinaYZ+P5+zN8wVcXrxzH+kAAKfhKSBguQHHMAU10cXVPEY+jsTKsLwiixIlbu0Io6SiQgnhSeCVAXROMYnTswEkKtowXlLGldU9zHDg6NIaY3niVjkdD3/0i54ACRw1gWQHnnXEEqPyJNp0QkjHAcSUpjZRnHFsZHUBgYOmIxaDj6YcI5kIoGLiQEDowaDDFQrFgUWcHKTF1O8gHEBUIucaoAqmBkQqKYbJvUFoQIQgiRaCxo6S96XY0KNUmWI9ThDQainVSK9RAqKVt3Tkel/4Ffl7HRkT8Yt5FoMfqRi4CmVoUQ86R05CDdfWgs/QMvdnwol8LRvIk3d7bXs72g9Wt3/qnw9jp/UqA3/7MSEAAUv4hgvasKI5pPJJNbgaNKdrOd8AVxcbj7EK/EgVPlg+P311lxsQSA0RNMTJDpupjCFFDDHSKZbOdS85W8GqefTm0KCbFktXapzYw+lYZsPMfMtXacQgAAXKDIqk2ooMPEzUhchKA6MIRQBJByr+Z2qjogYeLCMeV4FAsx8RGRkMHxEMY4iJ40hDRnQBRYAFAoR0AUm+6NY8WWrRGWePEA//ukZCUGZTFMyht5G/Jdo8mjYYaUFD0dKu3kzcF3Dybdh7C4AYsiuVQBWx9UhHoUxhIkHTOjDidMBMvg132mSxp9G/77S1+Jbal7tX43LaTdy5PS2V6AwQQDFBiogaCJh6SmiIZ2URCcjp9WTIv/hluRkfLCCo5ob5vg0IK/XYcAAFbQzwIQoCXaAfkECdaFjqLCsoTRVMstl7pOC7zDIpfgprLVumofjY6QwlKxdNKEAhJSanjYLLewRfYTxCkwcHSMgTgUw4e6ybecFK0PceFmNHtuWtepP6Hr8fWkQS2AGHPMRg4QNMKTFVIazAEimLBYJDzNygRExhhuGHZlQYZATAs0BgGKsHahY54VZTSODyRkE1xgM8Cj12l8xGUGIgIdBQFABUl7XtdRMZ9YIaU+yhzwOTDT9OzFKCNQFPP1Az8R6DJc06MysmbKi2NRQVp9GJJQufCu/ac38IeWz7kLZvt7Kq2/cNjVP+651veNrftpQdFyJMtiRbA9/+lIyuwZGLeQdL9jzlgS3hNcvxwoUQ0b56KsW1xTm0QaylcmobkY80jHCQTUqlajOlxkgpyozAQyYxZPamZejTC/Voke97JeYADMRewyEyqbGNqI73EUpcu10S5BTix5lQAE//u0ZAEMJG9AzBtpHiBgg5m6YYZqE+VHKG3lDcmDDebdhJmo99jB0ww4QM3DTgCoMHSZcMlCy7xhooZIJkwArKoKYIQkQU9YsGJXPagVLC1SFBepfpdVV6cbBKBZJdZkCwrtMZUk7OeDjtWgCoJydelxIa1oovFWxoy9Y+iYHqTREMGETfLu4cQTUwPMhausagIyiUDoqsIFCQSDsKfmisxMqYUNXkSoecTmVev//ioAwAAAFb8IyiEZpceul+HbjtKslerTy6r/NpARhYME9SQclsEnwRKr6UrPDkU6LnDI7WnqMyqwRO2guo1lMicgsWEaDRK/V1aVxoDJKgpeLmRqRm520L4PBoVJCRZt4hJAABOYCWcZETGIzhyJ2IXUzAZKC0wQIZQQmpjYKUNgQgAYOFhMwCzRBMiNQCUjgpZxlAGbQ1ERgqcDyjBAXGYCdZii40f1px145S1pWpZD8Py8LLpfGIJfRskofZ3pZKXwllNLasxHLgRlCYXsccNYqD6RzgrBiwQ4jEjr/ZMyOVbj4uLjqLlLuEq59uk/njOSReurGzY37GDS0JLp7HxxiTbiPhQasIxIECiaV7eJhKxtedSJv219JBgWGyguCZCBQKlCQeJipJZGwTo2Q2eTF0iQcRNPKNJubSjRk84TptP1pEZ4HTBAS2QZgA8Hb1sFXKGnbW06iptccNPQkEVGVQAAo2D34c3VfOiWx5MNJVSEKBRYY6tBc+MJBQEhpTm6qD0jaPBHBPaIAjR0EtjF//u0ZBeORNE0yZt5SvJhY1mqZYZaUqErJm3hC8G3JyYplg5YMKhw6mAri15rlgU9BhmqcheEt0xEs2TBMULuIrq+iyYKG0Rai9dJTNBeJpDcmltYDZKVEACi7Jk0AokpEovtrorpApk2CmnnkS+rszbQ1Cr68n7PwfqeJhXRT+siiqy3xyVqIiFxD9Od/80AkAAACm/EBgSwSKFtHVDhGdwwXfe8aJQKPB4IAZm8J6sn1JTHtUmTe+tLaNWJR3lUDHkI0o88pVOO+TTR1lv11yhkLeVrz+y8KhFt93tqi2FjHzZq99+A0RG/reo1787aouQHbjpyAAYdMGIEJ0qKhIMDBzDB0xApMjEhJTMHCCYxxur5yRKyAkTcBxwhH5ppGIBeXu9hchWGUrBAq5CASEhnDSHzSmRgpyNbYXOZXVZbD7lsdttkeafEACSBoJxZbD0dYeFySUJUQuKJQgbXUkyl8UvFzdmr0OXXvblFqpqE7e5lWi6rqajvT4b8Y9LtUU////6wAgADPuGljxQB1KhIIBhx8WiEABWCIiGQMwfmPMOgWkfdp0RsKqvHHkokBEZsjgxZa+UT5ksrzk1egctGVUfUhgNTd+HeGx+fwoeUmzOhQiU+3QQUmAnZYJ1dJu9hn3h2/DvSl65H7+TvymIO2lUAAGSg8G801kzzUzeY7tsz7o2QIyRgNUCkwzosxCYygsW1hy8waQHFyiYhUsYLBzFii4JiwktQ5OUYgQFQkSHAA8wKAKj8MoWJOvoq//ukZCYMJNxRyZtJHpBdBhmzYYJeEtEZKG3hDYl3FCadhgmxu0hxGuRCCWVLWePTrQ41aimxWF6JSJCs00Y1g3NHBPwQ3W/DQZk3pDaIptiCEEBMAoSFaZx/rpyScPnSP7mxzIJowxTIWhL/+xAjX////sAAc34lICIOLSYUtX+05gzFlix9c4Mw6XJxJEUuiMoGBXKZ/AglhYjWq3y0eOISJ7mKdbIoYj7lt9LY9CE2JVLtWkipXob/sEFFEymUepSxEenmnpoJsBlpK4NMRoAATtoNqJQJEgO4Aiqdcpg5aERiZKFgw9MjG4DMXJxU7McBFNi3pjWwsKoLiG9S6kqhkDBRcBVcZC0YwSQuoqNLx02ELaRseV9Ydh1stI0yVv7HH2uRKxGxwuFwGNhCDU8qBUFQfWIBBJUup5KC+eqyqi45Lglex0jXOG87zbXefNKltEw7S6vxK2iwN7yqj0LBvL/8oiuCF+4fZpYOcCojDmoR9biXSGjN4JlC53jIZKDo8fA3EZigvJi4fuHReOj9bJlQ+o1WzLTll0Lr2V7Pq/nLb6MiOPaeTOvskmc+jOsCpBfmIc7/tf9DjMh+vlGbMvuhAAMkoPARSrLGKI5mC6bbAEz+YcHghJDokhAx//u0ZA2MxOFRyZt4QvBhKEmTYYNcU307Jm2kekFtnSaNhg0wQCHkpwzaMCAAah4ZC8toAzk0UACpx3aCgOkt2A2YkQm7jwAStMyD1zQ1XoGbyxWN/5K4sBOlKZmKRx/aYJQTEIIjhKcYKixoNyA/NYolTyZowYDwsZRj8VtjTDlvV6cm2mbm2ruKTT9l+anvRfqqze7+86jjpvuXiuBmODP////0gAvb8YrkImBmSLoIGsO8d5di94ACVe8vFbyDg2ShCfB4HBIw4TQ8U1uFZIyqOLWdd3Fi80N3UgRGEKxLYZ+iepGWjqa3gninsVcyqn/81y89C4efmojgLXvj48udlG2ZjsABOSs3RDEEYZ9tGmRRu5gZ8EmHEggOTHHMwQdL4mGDZnwyYaQB0MLB4hIjEwiIDgtTxwIDwUJL0VsRYZakVGl6FwUxokxaSp7wS6z0RRnblO41fOHHIm5DSyOJqhUTwkuypAkjJttFjS88WMI0sousZgq9Yg51y1PYQUMyam6XeRlPz6mRJWYGuf5qdZfw0QEt0FGR8P//T/69tYAM3+EPK0A7gKaRdgR/oEWktMdxuPRnEZgiRSIIY3HaEkyUis4gNUgOVr1jCwtjMjYKZntKqmvlatyebWVt3MyOI8WSfC+ZUstSOmfcxjwsRPkCMEkC4h789p7VABqD0CJNJJw4aEjD6wMNGQ0wCDGImDlMZkYgQ0TCI9nwctgANA4OHYoXGKKzNdM5ABmmICDWBvYQFmwEVG0BghAZ//u0ZCEMBSQ0x5OZQ3Bc4zmqYYZmU6zRIm5lK8GEFiao9I2x2RAAUNIAdKfclIYAy1FtU6ukWF2pFNqo8zp/4bgR9HOd5yItA0BzGUmj9LSxABYG+I1MeMGWeqxTHHo6qXEoYltFfdvKsPFwahoXYdLmB542h5kqGblSrAHZIy3//1eeGd7ICoAABd/4iRjSMKDDvInVOsCWOsdtUbUcWtvEA8kHthKVvGtS8s6KE3ENFQoYFwGOt9XN1zoVXIem/lO6mV/6p6pfmP7CfBsT/8nK3RfZitKarm2dnd4I/XVuf/5AAFRsGhCGaZR5lcJHBBWZyLxgEFmRwgYhCxiIHgIcg0ZwyHcGSgECgCRE4BVIIy+oNRVwBbS85iNAIt2Up2uKkct0noT1SMVAyiH3KbM+MtWnNReaeJqUB3YMh6RCokXCkAsOAmmQLzey3I63VN72GVIXkXecfUPWVLKuknZjwUBQFlA+l7nDGpPKGKMCqhGwBvGCVjQpGO///0d0WAKQABGf/hJBAA5QA8OAeJohUgpzlLoEPIWX1xC5GMImwWLrgQVMF9MkplMSSi8sHsMcs3a6lsNKx6la2/3t7m+VO/x8oXAr+c1KGuuPP6j9lTn2/6uCtX9crrm1uO6s72EAAuSI49hNLGzOQU0pcPlMTQUoxYLNLGjGyMLhZjYKDi1HcRCoXCxGTJWFAgXKMhAzGwEECg4GIUrZRRaA+okEqWAYobdTBKl/16NoxaDVwPYtaCIZbE4+bbPO3zIm//ukZC8MRQlPSRtpHqBdI1mqYYY+E6kDJE3kzdGQGiZphg3pePEGUhsVkRVYgLEmSYGLLIEesIGl5yOXC9inFiezfU7tBUpnHO64mbuz23tjK5d7ekSNy99ovcjXmwo0JgZ/+z//9oAQAAAvfcWnsIgCJqUDJLr+ryQTh/OEwlKDZYSymPkBaJxSo8h+vaOGS4BAtlHJjDxsvwfE0IhlCdJkMosNGUQpEJBIvHKNCYXUKmRatI2hqiKLewUhaRYH0AA3cgAGoNblzHW8zJSNqhDbAAGhpmBOYUVkI6aMCGDnRVDhZjQEmijiKwYmETg2w3QAmYvOpuDjDWBGgVgjbAEIBepNEQAWE8VpJ1JSpVoLPsnKzd1rUKjrpzKE6CIKet9ZfMy2pt54tejdieCI4MEDbktrd8R6c7sbLxvb5mQ+ftcPDxGMru3rHue/bz10g+LOJMD4TAlBgXPvAP////6gHAAHf+MWSDI29Z4Xca2pQPFIw2FM46pfHmL3ZRQS4ysXikpNSYPBeJRaUD2EaKii6Zv3KQ0dMt+PqdDuxof8Pnfz+mdO8VDta/xiUtaFvcWcf6kaLla1+8y66qLqC436skIphQALd/TMJ1MADUwCPDhKdM7DsxMFSEUhggQo//u0ZA0MBO1NSxuMHcBZgwmqYYlmFCC9JG5l6cFoC6Zdh6RwBASY6CgiYIEQKAwBBAGCyEajCNJWAi4i7VWIpGFAK5Cpy/JVAwkJat0HAVnCY8qAr7YemxO4hKSanCMrwmUZiWS2hylKSFAzGkeUVhM20MrQp55hcvcoxle7nILWxexxCWlLa1HiKl0w+4zjHsp2LHNzwzf0AfIFdaxAiYZYwYc/7FyYGoAAALb8OrE0kQOstqEBQNCIJMSltmtJ8MGcYQiV58mQFpyEw12XEkFB5MoDzhiFOSTaaJWNZNCtg+0Z2X3YcGAmmLWJLtmy61ZV+gDl5M8bDusYdIbD5cmAAXHAcHJACapmBEGhX4bVGZhMMl0QhmmOB+ZOMBgjoEQsmZ4YaMcKhWaELlIYBdODUwGRCECgSy0GD2ZMGAhzVSNs8ObZQzZE1cIjLWKHGytHOMo7MsE0LmrS4nEo1wiV+5NjiOZCIdlKwn6nHBdy7jO8TQcZreznqHnMe28atW1/HcHTQGNBEBG0nFoeRK5gbMGCgJES2IDW4jP////7t4EAAHf8F4LhLOirhUpJFE4K0pIBsB/F/Gujo6UFiQslYjEg0AJrDZYDQLBESshUdRjIpk9GuxrQMqagUCufahy9AQjkkXvxS1YsNCb6yTyi+MNmmRa56d5WhCoAAOOMmsRi5VmW2mb8wZg4NGGDKYKCZdszIizMYbNkY6UhRk3GiQ1PQwDjAnNcYMabiaRSI5RmCrFYFSpRmaOCRRFo//ukZCGOxNcvyRuZYnBW40mjYekYFE0bJG2YXEFZk+YNh4k4BR1A1pq5hJikPQg/KX5T4Wyp4a1wfjsB4gNHoHiEsAEJRXaHFGcLi3V2nJ71noup7rNa+313thyfymvmkhY8IFixIGBG1gNj5YnXQKDT7E2g2PewQSf/0AArf8Nyo03wI8kpWG6cwhqjJsijKJijWyVILA8SzLaeWYKgUAQFwZTchQhYNSZczByc+xKnWD0KB0VVQjxDKteYUuLkSxuwioKBGUsF971iJURZoztSbckZwJODBo5BXPBnzBSozlABg8YKIE8GRORoBkYSDGShBk4KTSJgAIYkAKTLdBjmYgClpkmEhAUQAITGg8aMjGw1TA2QzT6R4DANCa4IoCiMAd9ij+qZOI6zrRXBwYfZxLKOA09XpemC4ZnMaOH61kVgOBkRKcMgbu4JdGo3ah56mf9gGLRySEd5tGjzUsdKyvt0KrM4lwgmDxwe17f/+z/+9oAAu2EYeaBweJdj6KmzZEtYmkUmx1o1/AbWWEl4KFlsQlLP1HFRAtaEH6t4eJFPOHtDlihw5CGaQ9iqRLbNf/4OVmK7hvPj1mWFmpi6rsNvGxY7YxyJCgAE7IzORaM0BA6SBzM5YOIE4xsW//u0ZAoMxQw3yRuaYnBag0lzYYk6EV1HLm2kdsFqkiXNhg150NDHoaBwgAQJNCRCCQPDGQAAwgu+AFNhApCoMvaCoJjACNZM5aWFRwGVoSG/EApIQtzAjWURWIItJettF08YBYWA8qDoDUVARLxNTobBkTFAtKhqTPfRFlItceUKpYY/1Zc9mZfr07N+3dpPs8/t+l9nntlU02auFFAmwGyA9kG2qYJnB8Bgs0qA2/9+wAATaiNDAw0Y2pIBMKBlhz0ZA8kjEgNAbKjMLQdJJaHQhFd4UD4VGANCgToRtNVMQpFYs8+c0sgyLQkDhkk9TNysZS21+KlhwRtc1I8iA6VlAccJT7XXZ5Z3jQAHv/yuWNAGDsVg18GAhuLGBdICiwhDC1RhQGXMSlSxS4L2hgIjcgkLvJ7AoGLurdS1KASTsGSdX5aXqqOQQAy8LioOFqCaEKIyyqJUiqnahTy6W+tcSsXDf235/ukLMbMwKFLRIJXOijNSXWv0FqjGcz0Keb6kxGflGGl3tRjkNulVL3C/1ReTWpoANuwAqBOAF3B4QKCDpQsxTZo72rFEskoi2F42CksFQciePunqQxShTY2FiqzRUfO3tWUvL529bstARRRZSUyBzT8UUmUjGJ/6yFssv5SNX7r3fB5KxReL+5JqAATsiOSBcyeOzUCsMdkA+IAHwF+TPrOx82AiQhQ801Q94BSrvM6yaxyGCqmuZiAliu9fxctCxf5b5YNfZCV1YaZm/Km6Ra17q+GxL1fF//ukZCcMRLIrSRuZwMBfZnmNYSJsEtTlJG3hKcFnDaXM9hlwNOrTPdK6kzG53Gzdo5J819Jlcxop/lndjK/jzHHK72xlnTX+gIAhtw8sD7hw8UFQXJtam9RZwZAnMCNU7iF4hWtn/2a//WlKAAlAAAAFL9wzwKgTQBwig8sQwXEu1TEGAi9p5YMBSzQ2QIlGhOnWOULsEZiTa7yiyXjJdZHCbL/CWiXcxWhls/Nyzq1Ono6qXu4KHiqFSN9rHkVI71AQOFxY2FQvcYEIADmkhzyGOK5aI7QoNkMwsLmHAplIURIBkoKaqCBJyEFtCOgYxNwb0JJEJxpxpSt9USlLKWtqkUPT0Tpmk+HhdeLteQzDDw8jhA1V/QfIxEooyfI0aRAVWQ0XXijzki+D9kTE37NZAgNb2TD8s9meebFuNLaaVmxrGLy9VSrHulRjAGoLYsLllix5cVDTxFb/kkav6d76gAVdsEaJqHsQoRMYpSGWAnnMWINJSnDpDeIg/LxHKkK76n7Cxavw4UIlyVgKJPj5WV6WQF9s+HlxGWZreo/YLGlhUuuorYKRQysYaRoU7HvDuKFWBwV2DFWuABe1tMUCTEAQ6UJMUSjCUAxwgV+MjLGAKTAZIVGBfodFCzUG//u0ZBIMREU0Sht4SnBg5vmKPSOiU1zXIG3licGCmKVNhgngBXCBUkdhUAkwaUhuhmpsNDDgr1gxe8vUtgd+4edmAS/zbMTZtSUYWOSaixas9cWk5aRBOOGIHIBOErJv5SZJnETnoFKUlc1r3xn5Xv7EBKOC48H1qYbFGmLjyioneJne3qf/8MgQAAAU9/hUM0CaFeHwLcSkIQpUqdSoSEyHKezYsK8/kXHVyKVCPeXlQpNDlssJDI69RoqD7KxNRsjFvr2U0v//x0vwrVM2l8ku6f/w/BGgigYf6pflUS0FbbjLP/lN/93AAC42jxwsyRnNS6z4Y83VhARYZKbGOrYkAGOgA2KYIgOmEKgNMEwTY5Z0GqbBYRionWYBiR5EApBZIWYdQvKnKSBJTtNQ4OS2itSpVfM+vJmyoJxSy0h1bGxaPy+/XBcwiubrUKy3okc+zS/ZbbsXW9almMSPT1pbn87L220HoFVMNWSxphALwm4CS1JkVeKPB+Kf/QKf+RL6QIAAprQ+L4BgS16hoKG0kvsIgMMEiqnYdBDwNfW9Ex2WFIjhcqWiQPZeUF/4lx4cttvr3nHPbDuKjjETPY6Xpu9e/mVGohndbewIooGiwLIPhMVdUpynsdGQLjkEscsagq4ABWNor8VqnWF5rmKKqRioSAQAw9xHjAzwIItDVhCHDNaBCaPxmQHGgqRFI44wckRUDwJkDmIEJDg4F/4cakVC0QFiq0ufUjLZ4dlSncxE9QSwcCOQbBwvH4/Z//ukZC2MRL0xyBt5YnBVIvl3YYlWFKzTGk5hMQFmjOXdhiThjc1KXFh9h+fUp0cdullNnKTtnYTV5Vd27d7xezz/MihYKQaW2KIDFiQSHNIzNptOeY5MR/+7FPb801OwyCAEF76iwLSBgyKIlKVPu01njcF7MiFZy+wPad9zjA4fOAJb3nYpoO1BIZGEhT2UDNpgBYJiILmBBT03Ac6MUbJHhGRFxgqBgiRvRWe2hLFm199Sl6wBukFnYxgVTHalMbCAzgXAhulgdmDj4YXDAXBAiE5gwQGSxU54CHoJDYkKw4gAJPgosJBEwTfsBPL4M5FTFJyqpKsgWIEgSr6pJoBF6quedt0WIYymXQbI8Ts1YiyK1FODAoXPjBDiI4TYyXIjLD2ibIUYaplFDLl5x/uW7VS2e7Vwes8EDgFCRRY4aGmAFahgZP3QGsEPhj+btUs2nuFdUCi+h4oYAVN/go4hPZIVGLPmlTRMugYJw7GZOOhEKh3ywqn0mikEC8UlGtQPhAP1CMzkPib6g4pDxVwsVn72juaQ8i97Lyd/2xFhyf6HnDEUr6r8PmrIoNf7qz+M//YAGbaw8sWBCiZMVGCoAYboplwTAhZSkWJgcxCoagyp0RcyE12EVygCiQ8Z//u0ZBWMBFE3SZt4MnBehEl9PSZiUujjHm3ky8GlFSTNhg4ge2ENsFkCacAMZSgm3v0zT3pkcYi0ZjM/NhQw9APLFDBgeymb7j8FAyRbSflyyJ3tBPpQyU0kyMvvgxy3hrm/tOiLh4YJyaQaAJskxIUQw01YlQ8NCQmZRd/0jxR///QACVAAAA7/8EUGEOgegCqbwtASM/C/hWNwgaweR5AiWJh0pHH2BIQc4Wzu55LdjmG7RIvWueicstvba3S1H25KuVAtjKssdjGpVfp//kWNWu/f6ZqHV7pxvPvX0fz/0AAZGyYSwGnBhsw+dQzAJLB7eQDosAmTGJg4SHKqCMLLgI8o2CJDArCCgMCkIYSClhMcKAAYQyWm4joCtAMDiBbNbag66EV51W1+Wd07wwPNWZND9SD5qap58FAThyJSiUPKEH2WaxT40foxDmZb+Li4bTmq/kd8eJntOLJAYQGjp+g0EwxQwJBe6hjKXf/pU2n+961g7A4AMuobxhzjmg5jdQfiPARxHnLmXiuticHLfo6VtHGjrBQvBHnywfDoymJDSDkT6tIrcTZRY+TzRfsL1UwpzEEIqF9IxiVYMUh4tCMh0gdpBxYLmgZA4gDazoYN1Bo69rmx4f////3f/tXVACAABq/WwXTDGzY0ceMZYzkRkx8Wa6YEFGDjo8ohgeBBBAKSAAGLAwnS8UrFglRMeCS+L/oxy2HnQazLlV2mt+u1yYcji8qGcoqqHSsJYAkYvMHDhlVZeiQGaw+e//ukZC6ERH5BydNsHcBbhPmKYSN6FQzdHG5picFNjaXNh5hxf5bWsrFyvaXvLjCuzbNGea5y27WCPSRXK8KWBpmem9Z6pea8PGeuKkwsQdXFtL0fvo5AAIAAW7/8KddoWOhPbeJuLFYwu6NRK4+rvulTPsQrE42XQFU3JRImG8qXUkygVld2GNaU1i4CEiwUfF2BEpFI5ydAjYbeImiYi0YE4sx+46dCiwohdKmNY5v3eoAAxtA5MwTP7kMWIkz0iTjbQMLDkSDQ4EjNDPNHHEkCGUjHngnkInjfgRMadQaZ+ZAuDRJmIoCHg5GDiBhSQBXg4wiaksVT5ZgqDAwOpSk4WXUZLm22tsrgJkNAVwUA6I5UKxFUrw5Jq8dl55dQfKaPwnilD1j2kfV+0Dt3HqMJ5d+tL/D32753+rtMef8wJXmDR8SuFJ6wgTCDG49Tnb//fynY2vYuqLgJTf0Ys6QNDugYiJLtGVSHmK3mSih+G68UbmrlIogCghSQw3Rhp0qKspZLa94weCiByY/T9uiaQMrAzH0WvxWWepnUM9KA4c7hnjW3B/trBFPBuwIAAAANtgD3QWmR1EOeSjj18EB4cWmEg5UDy1BpiGSkcMJoFCAU1Ti2TKUcWdKKoBQh//u0ZBkEBKtESNN5QnBuCFlaZYN4EtERHE3ky8FtjmWdh5ih4GArLIESoIHAMLgcKAuwhDAjyv+0uGHEiLru1HLxZAXAXBxRFJJGAJixN0h5MLRtJBp7z2w5LJPVDcibKItZHLFTLRHZFSMNHaxco9pHM+qXUXVzjiKVtBV5fG0Pb///of79YEAAAAv/4O+Fgg0s4gAjc4jEIxQ4cFEQNdsb2S6iX697XzwzHwUj4fVLggie+gPPRon1VmoVuLVvO3VeIRQQLZrC//3mRSZSaRx5jNREKnl5ZaHH7bEDkuwNMmpn5nBDoBgFRi1bQ3EdMt////1gB+h0wmKMhyfianVHsrRwo2ZQImdpRmZwCmgw0jEAWGQmMyLsAM4PPMMIeLDBgAUbxCObborjJaeJeZBMhwTGiKuENVptuuGA0Rrc07z1SqLzUcXlei+cskBiaAIU5AMRljCRhUJIrfc15cjB/prftV39pvUd9bv6m4ptm+2ZnfvWI9mvO2rC3uPd+7/9Nvfx9q0H1gIYAgAt77B62DIfEQCIoYk2LEtalCvolCV2P0hCIKBRgDCSOrmFjkUCJVuFHt5d+6TgFIksChsQcGAUPf+nam9VrMrzN8YDqwP9nJCT30y/91r/7Hpbf8q1n1u/GRUAAuNk3k7NQ3jKqYyK6MUmjXTQhIA5UIVI7tjMpBzJwMYXjMEA3heM2LzJSkx0bFSEdSQMHmpoabKUZCHhBkTQoEQiC1wFNnI44eiiuWrLaJPsOWHLWKmp//ukZCwMxUI5Rxt4NMBYA6lTYYZYVnUNHHXNAAFqlOVOsLAAF1vuxOLtvE30gpTuNS1stqbiUrtRy9lk4ovR9kjEpxCNL5BI2EpvxT62KrGbLTZ+0fW89aRQ+uyRYwOVjjsbDRwkHRIO//q2alVOH1g8BkLALW+AZSp2SlL5oZt2aY7jTW5uW5ZdHwDYExSBozFyYmLlChSPatDVijlYN5nXChjkGJrIJSoegYPUmw2lQe/3f3wyBBC/RIFVnwWgV5VCR31yLfKP4i/8AAA5EDdYiNVmUxvZRxxCVJBg6BQ+NNHcyMFjIBoCC8AhaYiFpncLGMgMLCouIYDCjiGUUGAvmOLmPBkyAxI4AMQu8MMMWBJQ5QBFBBeMwQmRFtUcy8KQrSso83ZO9+FsJFZXmzwzM9+W7qPe6sSo+6rQ1Fu8q75+Ou97vOnlkV5/dcq1cs6vdfq1+sv/uW9Wfx/fNdy3zfeZYflzd3uH7x5dA4ioLKWhzbLv//662MfYWkA6AC/sBHFbX8Ioqwwu5TFYn5f5sLCVpRh80UZQRVB3jEEAbTQbwgdPFa2XtHSSTctIpwfzQlUkiSZOe2o2tc1l/7oh9bvmPk9TUQ2MGBw0DRrKNbYs10HB+BEARRGgAAAB//vkZAKACF+FxRZ2oACmJbkNzWgAIOnXGFnqgAJSlqQnNYAA5ODQklTm2CgSS5qCOxt8zZlWSpi0FhUW81eJI3qUw96KAAiiYBCyZOKkZ8AUc9oeaKNWBpEYAYJKYGahIBhsyAeww4Hkc4BkALAYHAIGVRmBkBCAZrMYGrTiBwI1gZjDgAw9C0MCoGAkEgFFmHTAYsFgGwWIAwCgEHcugiBYesHzuFgAv6HQgNBcAgBAZkCIbCAkWAYZAIAgBBQEjNkqREm2FABzRHZbIQ0BYBhxodkNuHJFArUbboEWPoPTTIsYHCiovLZ1qQWlMFIHnu70kamVp1NXv1Wqdaq/b79avU1LpdCp/VU6lujMnQY4dRTLX///SWYF9ZlY1ZZl///6Bu7udRl4vGYAAEAkAAACYiKSADAAIUSBCYKoBI6IVBk348PdQs6ZIIFi53HppG5p7QAPGAAHrPGWdgZsZk2CBpqyQEgmE0OPImPF2DGlTGk0LWBGOEz7kO4LH1YE+DIsGuiIWzsvhBsEw8QgUgWctYiRQNglkzyXXjqTdm7a1jnru5daz1n273/z1vDv//ct34Qa7V78UVWhv/+3/Sv1ocdD6v/wCsyKt/9zoQJrghFAAAMO0CswVgVDDOLwNEg0IwUBvDFoCLMM8VowUAaTBSC6ML8HAwkArjDyBtMFIIoEgzGCwEOYA4NRiwDUmOYMKBiMgAYhFIHD2eBnEwAY0ZoGqCqBuATAFFUCgYAx2nwMoGsDLY/Axu0wMSl4DDY6AxkJxnAQBoDM5DAaOgKCgDHIUAFBIOBAEgeGLxCUWENtC5gCweAiBwDgWIDgWB4AAFFsE6h+AWpGOGeFkjTImGphv4rUSmJsD1iLBfwcwc0ioyJs7IrsI0PokHOGRfYjieLxNIm/17smtugi/11XX7b0N/1b/9W3/6n9f9N1pUkkUTJabf//9bqfSRRWxa/+LECh44NAAAwAwgxtAAAMC7Aqw6BNZJqzJuAgFTCoswqRVQy5cDKzaFw4QIiQyAEQQIXFlUbinyIAqJGsIwzVQ4aOGXQBJBAEijRyWqNWxwnjj6KtO/ySCqlLSQ3EGgTdA98oTXe2Oy2TUt6nz+P1repZSTb6xXOjy5lj/93Ad/Ptmk1aGiRv/3f/////Yl+3/xelwiLf/UWVIAAFJGTLBYxmMMkeTKFA2YtMgOzFSIxQGNwEy3pkIUCTYOBiI3InIABhg4kFg9JkANLbkKhvLpmpJa4tSC2wOY3jAwhrHBCdP0uipkrYp9V1dP6G//ukZCmOxR4yR59vAABVRQlj57wAFBTfGG3pKcGUm+TNhI3wF4tLmHGe+GJdnSWKeUTM/lST0/LqlePU2dip21LqtruV/DVLZ7U5lrePNf+X5b+r9dJUyQAoK0F0oKhCOQePWRZFYp6lf/p320XuHiqBcm+wAKf4Atp+ivrgZwqNotyTz5WIUwulKq8s7YlVwmYJQsaJf1zJeijVD+PrLyDq8XNdTYpqt95v8V3uB/S1vnNdf/OPiMSc4KGhm+02VC3YNXeMSlyGk40yAEU2mGM56Du+g1JDC4KOARAFGGoY0jqWGlDhdMBRRZIGGwGhNYTDl4XBmmlmgLloSsKpQDRAGjNhAoJGYRiwoPQ3GgTzo4vbUedjjXYrLHKBJGBYCiwrFJ5oiQDAu8sKoq1yFV6aJtfvqke9mdxjUydSfjtwWbzKn4NSvY7XUmLLsDeE84xHPIVItzcIf/MHV3kizjRkWKtBAUEp00DoKl+1Ch6E4QKQoGk0cmWDlLSoi9kMu09cua7VDpOCYwRilEAdluJ1dN4nZXbETROaP6jJQZBfH03nQKIWLRzVqTJtDiVDTxpRLo7ZU7YpcQiP7lmRQhxh95cOm6RedPCFdOinRFYBuQO/pzHek06NClcFCIKF//u0ZAgMFSZtxRNpFqJwY7kaYeY+FM3DFm2wWMmmjqRdh6UYgKQBxSMbMS1gAGjFkMRFJjA6GH6LhgZMFgUcBB5CAAuY8GAJKSzEJsNHQ0EoqICS0KCZCc8aODssCfRwpfGFzwh9JFQK5aO/Mvqy2GYQhSFJ8gVZg5EkyiNpTZGG9ir/FHiybcGFaqFOgmv2M8m7HeWzyIhHetdsz3Srf/9+1Ka////XV53vaVmSUjspqMy2dxzJImwIQAADutga2igZQH9wxBmqQiZIly4LwGUIYhCBH4bxpIainon6GQEUWKZhi6nU8GZahQWlZfNCyVhJSRX8sZc2WRFgXBUkYWbAYjF1B1Jc6DwAGjVzIwYdeCTVFipgkNF3hiOCuhCh+1////7WWHbXAAKJEnzoZyR0aVeHnYJ6ruawHDRQZAqG5ExpBSENhi6aODAJAQYbGCBYVCQ4FgNgiDZgQQREqfQWADBQsRApg4O8DAC6jyrRdt3W6S9w4/ZdGjZI0w8HgFTgxbItEqqqF68pWpZmIotJoHMcow1sU5B9mfepdt9Z8VdZ7er1RUrqku9nzfaZ7InpdN+317In/138n6PaiOkjHklZTCDKi3RiwYyBVXAgAXUipSPgS+EFjJQgEFpBQywJgkZQ4RUQIfxCKMZeBbxIBCJoNrjBUCyJYsXgxFBqo2ULyicQtQi0v2XoWmhQiBxAWEwfWFTqARDKSSZFxQk6Bb7DBsobg4sQm1qqc58XYmpP///T/wrVABlbROTO//u0ZAMMRKIuxpt5SnBrxPkDZYNsFBHBFE5gq8mXEKRdnSRgBqUBvEbKUmQgJphaPDABBTDAIMEDVkEpjqNEYheYxjEvgIq640UHJpForrsYAhu3ZJhqabbjqxRNoEPsLU1qS6RUDgRKwbRIgqhKwdaAhOER3bqcvCRLiT5yRVtQkvJmFwXbU3Up6yMOkkAJSjosusXCbXtJQgeKoqS5ijyVz9X/m6cLMS2LuWWLODAgasAqaxhK9L8MiTNMxkJFM4NrhcZpyNUUagkiyswEgdg4OROH0WCeUQtAytSMDv8Elmp26VF0PKrPr1ixzoJ6GGlJmy1ZmZmTP9BUPCJIZBJc8NFhzDyRY4MJMTBZxIXGMA7f2Jxf///u1dEVFgG5A1kngdKTLiXMyn846GDAwoAAIAQHBw7MeB1CqEG05qUccgCgDskoaXA4IKuFAhcamz/rBtYEQ0MVcMNURBgXkZI80tmpc6cOvM90/LYxyGZZNznLAgHgEMCmD6CIiIRQC3GOph6iyFIJFFhwvR3EBZkGtnLsrOyOKnZLTblIi3oqforP6e//0///9ORnWjdHZUstSxNZzuVSipGQyj5xADdrIHEYCcShl/nbeh0IMMMEd2OJMMydxt17guAJg2KwVPCEbFYMgQqWRWNxOCw4K3taSWj3kbV1JZ2Uzcrdhn/tJGwUKuQkCHAtUC7VmkK5QOML6m64wf7Uqet3aj//6/imLUoVAgAAAO2Ro1Y2Ah0Y8lmdURzdYZSKs/MgEAxI//u0ZA2EA/UkR9N4SfB3Bsj6bYOkEbG3Gm2kVsl9EST1h5joIYTWckHFKpgjK6k6AucImvJ/F2wCNCQxfVkcFwGwBtlzzM9TucuMQOio/Ka+qpW1JEnJGiSTZblBdpeOmWJKrFoWFSwxRZQGNBVQspag05LlDlHrbkrZf/0//3/sMJ7WlnlRGBAAABVtgA4CDgWYuTnfb5kukdaGA4hLdCELHgIDASSZbkta88odplypr7Yk50oXyglwqVczWmdCPQLAPBnLh8bCYMxBcMlZJVIkOn3uDjJFQus3A7dTjy/Il4Z07t5ZF5Qs9QaDyQqKGG808HVf/////TretySQJljUBlBCFEA6lVIQgz0zMSGDDgoQi5CTmNBYVMTIScLARjRAXbMXJwEDo/ppo5qJv4kQtld7oPI8ztsesMkeeLu2yMiiGAoTtCVcfJydl1oaJA8UcPLMwx6UlrUE3VRGXxm2pc5I5nEsWpNG1qn+96839+1/1mdenQvX/////Xd3drq1ER7n1JvaF1iFwCAAoAG7/YIKwckFYKDjVUZmpCNxzwj8UhIT/elkS2idazIRen17EpwBW/M9GPlU5sIgAgMDwDgYDBw0jS29a/u+YVW8PguRB0sI2EY1yntLcoyBT7VyzHL////9P/1KAfmDuFI1ytOcUDQw0wYDMMN0KgYHGwTYCDAhKMoGTLhEEgxl5YDh5StWAWEi+YUEWEIDAcDJXyIMA0iWIwGPBDyKww66S2Xnhx0snW+akg08w08C//ukZCoMBJVwRRNmFjJf5EkKYeY6Eq3DFG2kWIGFkaR0/CQoAWEh9hbtGdfZPLRr0mVrot8xd59lWqzGKat/veusjMv0bX/9yMf9f/X///RfToWNRlvsj7saUjkcK0YxSjgAEAAAq62QtwBPgb9WwARfIuKUBKcUO2kug6xNXEpTwOdqWliRljJAtgMRQTj+AQKOhbLIgiaY+tVOgToGLTouo+ayIdFg+eOrYYYJBqKCltULgBdTP1ve6o3///6f0/jwAY0QDgC4uyYhSmSvACHjFCgFBZmImZogtVBSkEI4sUCIFDhUKBwIEBoUHj4w0DJhtxY2kDpOdUSGCsrvqFNae+XQc1lkkZsRqJSKKdMoVB1C8S9YbbFc0DD51/8Z8iXUUpxjt7iDtYzI+dksznIbl0VHM70sutq1tQj///9v/+/Rvv0K+zGrRTI8rEYs5kGGg1ObKOoEpRLBIN9tAWQ/lAwKEIGFDRpCgCgY8zp1XKdZywgdE64CJoBVjliM6WRkRLJcNrqMMQtqrVUxfI38qk2EEdYz6pBG7qg6TGma0PXvrTlVR5Y2tYnetUchP/////2Cq9iqqjAAqfWRDXJ5uiyBomhUVIBJxBtH4RiICFE4uFA2GtHX23NB1c7P//ukZBMEA5cmyDssNDBpY7jXYYZ4D5CNGu1lg8F8ECS095h4heAUshmO56vD2VjItp6EQUUnI8uwsiSg1Gmp7ZEKZRdNb7om1jmSpaadHmHWIUIgWQHziRWRvcgcbKvJL7ZpT3uXQ14xn/+1f+n9g5IRAApIwHXEVEMyTYRxMhiZnInCSvZe+6JzP0mYIZg6jDOmAETUqBYWUE7C1mIs1KqaEknJ66YrcyU8GGI5YxlSV3OLDHmgyhExaYMRkm8OAQKpKmyZgo2XNWMaln////0133KShQiE5wUEALsjZCVgWgmqPAqesAaZUPgocJZCFwV6wogAKgY6CPApdIE2kIbPuz1FuYZmOhPRQCQSwxwkQl4ceTssLvgeig5bEncu2Z8/l0V8rd9a7muBc2PD5IgWgsg0QMiqzYYCTx6kNVW2fhRTWq6W/f//Fl15FxmKipguJSgWtYDrAqAj/2gCmNsnILc6WU2xwg8hbQKSEsKMQ5yVCVBvPDdSTQyxSzlYmvKT2SATBI+rNAw5MokSKN4EcRGDzNjr0HGuEZwGzJUege+QudBadAgFQGbH6v/////9e3xSCvmB9AZ5AZYec2GAygKtN1MKGMafLNmEEJ+YoIHXTkQzR3GhqyWarDAY//ukZBUMBH1xRRNMFbBkw+jXYYlgDzCdHGy9LwFgD+Ro9iEoYWwZsmkhooKoe6C+oW7FLDLYBcuOCselubrkA/WHNsVJHVh5djaVlzsarSnt067jOzu7FPI+QjMRkqcq+jM1dKPZ1VLWftqneVLf6ev//0qmvurOd63PSyLPc7BzMRzHOoCdBAc8gAHZGwEJCaYGWNKRsgZAeqqnsytgbhsYis2ECpUYAoPhUQkdgyGScTLG6lPyyH9feJSYMPoofeuK2WYpyzVFAJdkqiAj4pSP2tKtSAhskk1DOGFWkXf///97a1sHm7xc6LqNoYAZrI0fq4FRA+4IOAjT+gEFPcKGAkAHLqvLjpdIVuaJKKSLYY4+BTCpQsyxlA3VacxllsMpYfsKSQR/u560m4zKbC3etTRkS1ElccQ9CHopa30EXecXLgmCgFpIuHCdVQFsUtA0hpcWMBAhh72///ZXt2WxdcaLLNgoHAUAL21lZuHqT4fAF8aBNDfJC2JlwgvsgkE4GeWAWbtClYV3g8tBxj1RRrO8oDYuSa0JsB4yTSDySD1QeueWF5qYoE8DE2Youbnvv2srq60Wr/+jWv9fIwAo2kDtx4zcUHYADShkCyZcUA0CY6eugXx3YPnHZiXS//ukZBAERDIkRZt4YfBco4jtYYZYENSfGu1hhcFljeOY9JnMjZtoyhWAqnZmQLR5Ldl5wMIumsNBTCHiRXbLGptrVAJYGg+ajOW0DsYWg37Y7QLEOF9846+63Z11kzP3GjQ4ZtI6nLKRRFQ0aJjtyEOLLYigUX3P//6rYo+sgWJOGBcweFRZpgmFQABAAAQVZGBWdJMEde3jitNZEm0wtuaEBwTmAYG5UP1hG46Wh6SjjayxIDhEsiTIztHXJmhyU4kzmWfIJgZAnAuED9h+lR1D2RZDD6hv5n////+hFJZdREc2bicsCAJrI0dEEacaGRQdCEnRCJHohdg8IwpChRQYOi4zTS2yPjd0MnZSwqqYx1YjS1uTS6YWQg4DcJxKMjxY+dH7M9/Po87HnTxxp6BvWMQolbu3eHIf2LP2c1bxuWB2GTKEjkvCyB5WHVF2nw0eEp1aZGo2LI++r9+OUdOtv4qfhsBgyXCZ00Hw0bkA3wrgnCCj4YHxOkIHAzIchaokaFo5lBlcGMPB9Mmj4BpQSRoJRVJApR1oF4i5cWWWLHQ6gWCY86Yk32Zo0UdFwHFKWwlP3sxTf////9fNscTaSSJCLSQcDMQMwVXNZQjOKgpJjLyIwMFFhoWSgsBh//u0ZAyMRM9xw4t4E3BaDcjHPMKmUdnFDk0I3UFoN6Nc9Il5UCGkoWAgqDjIsd3GEwQ0XgiUa+K3szSlM7B4atyQ6gbqq2OS2BrTB2Bvc0CGXoeZmMOxp/pBDrrRmivXpJfn7dPy1V1bq5BVO5svM7Xr1qmmT2b/dm/6pppm/Xf/9///TWZX0KyEIiXRSEICRqEKDIQ4EEZgMKcCCq5AQAQWKDDMIAA1BoAvp0iHgBoggvTLU5BDwVDGj3E2cIh/CiVuulRKtUiSxAQ5HsyL8/7TYmTGEu+RaRR21eVsW/////T+6N6IyN707f73////////fv9Pv70eelYMgQe2DygGJJHuQg/ABPBxEJyx8YMAfMeKHipjBYIDNKLNJpUgEArOC5AOJAIE1tarDImmPUU3ZnQxFOeB3LuReRU8DS+ayrWtSi3GZdcv09dx5ZSXfsa7nbsKrDMjuhv6rv3qnX1Qn7d+j33u/mZvdf9f//X9uz5WdGIrsh4aGfGrUsbLNK1KZUYbzA+CjSaECFQpuwNgHUG6FcOgRRNuaFGVMwrZAGBJA2oNqoIEqG5nIzpd4nchYbTZRLwTKsanjKleKEV3ctW5VrX////VV/1TVqJ9bcn7r///////+//Xf51boiqQrnWCJT0BIAADEiSAWYJTiRJozBVBofDwl0lYg48WtWOOgxwGxCdQllq1NpYhTDK+nielmbDYytadLpFCcEhZZIUmDbPUMGkKbSJJOiGRVCkfucisZa0f/129Gd7V//ukZCwABEFxRFNJFTBkzfiCYYVqU1DFG0y9jcFrE6QokbGgZaM+f1v1rXtfqbdjnl7k0rb//+nXW5JMysDdkmBlVy1BmZwju5WCiR2DFIHIHY4yAYIDvOa5hIseQu5+ngsuW60CrWV+2EnrnS8TDIfwoWPoaLKI4VBiaLo2nPjU07Q4JXdSvmYrqayG//////oqn/p/W1a/3y0f//////yorc+VEnGHmMx6WHKccYOnAsBUERNAikoOUAB3bRoBoBCM74WeBQ486W1RpQUiqhqrVvJQo3EuYTIMJZYzzQLWfywhSiUKFKhRqxjPRPjdHUUpXG0TcsBlheDIJ+bgupRF1NIto/hrEMJOcBeycE7J4d5mg8HIhCKIwtG4eCIWyYJZIK5eKZWJR6bIA/nh+cNp2ENIltV8EECwsaFWKHt73oSwWfu////6yppwtPiUXtPyYESACX6MAQB4hI0lxMNiltCwJEJEwxJFymLks0sIdxk+UH5hCcEMqkoslFALZ4SwKEAgiYOI5DqRiIWy2eHZwnQoWlq152OJ8EwgJgWM9/0J////////8uPVAyoIQAAo2kUAP6hxAUoIlAzyJ6XocKENRRRGA1VU90EqXM4i+mmiqwBBYua0GSJFK2wG//ukZBiABGZwxFMpLTJcrciqPMJuT7HFCywVOcG+t6FY8Kdx/MNNIRw3yKYmQtIhtR42Jpkp9W7haamuvV4RiIHK9Q6hnqX2tql3R9rVV2XoznlP+e11STZKNZG0uq2/X///b15HOUWUpXSUzlVKEce4w4qZYdBilKUPh4eIjFREgADcYJAVMorTMEIQqEq25wQlXtk7wAucAgoFJO7nWlkVS52UkQlHSuZeCYxWMWXRqMHVTaWzrWu9P///+v+/6dZv///////X9vUrOv+tzqYrpNcKdDlsFOJZ3IABADQgAPBS7QNIFJXLmU++UNUTOn+WeX+QYrpjUsUh+SSqV91AMOxrDlWXdxzwfaPy3K5PXqaEQw1RGMM37/+n6/+9F3qml3R0Kre7IyK5CGMW2jsxd762T/6d/bnVOrts6qoqJy16nGMUQgnGbp9hEKrvJl9KvRMvmGOSKAFKQAIKlUxJwcoiJYjJjPDCXlGZ1kPVjKyM6ESuXjMDk2xYvx90nrCYsucTcF6+nexa4zlGpOG///ZZamUkj+nl43ZaGTXfHDNJfLM51///67KMwJGMAWIjUzbdu1bYfmtoqKI7nckoMPbIVwxNAPoGQAJEa4E6A4qBClK4wqwXqdOlsVSl//tkZAsP84BxwJHiRfBuDjgSLCm+AAAA4ACAACAAABuAAAAEiqZ29hK6fFs51CjfG81erfo/Vpvf/6Np8u3L25jPLzK3K0zlQurGVnMVHLmAm9Zvm///9fmmuv9ppskVR2mJQWOa2einXVhCHoDZgVBFIcjzQ6PQ4kGoAoNmAkAESSNoEIOVtI2JJabFY6YVOpMuD0t/91/xfhDNfuLKTTn/kYf+GH4S+LMJqeIUoSmhHNC+GaCtFWhScR5oUjJP/41ux957jDJKu9WhzymQuTJZFZwbJVppGhCFjWIrLFwMnEKFRsEWVRSCJNJMQU1F","burst2.mp3":"//uURAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAA4AAB90AADCwsTExsbIigoLi4zMzg4PEBARERJSU1RUVZWWlpeXmNoaGxscHB1dXl9fYGBhoaKjo6Tk5eXm5ugpKSpqayssbG2urq+vsLCxsvLzs7S0tra3ePj6Ojs7PDw9Pj4/Pz///8AAAA5TEFNRTMuOTlyAroAAAAAAAAAADTAJAT9jQAAwAAAfdC7PBx4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//ukZAAMBCQyShMsMNIrIDkdJEEBEpDNHBXHgAkVD+TysDAABKhTlJFAENFhACAQBoDQSBLJZPMzMzM168IIECBAgQIECZMmTJkyZO0IiIiIQJkyZMmTJk7iIiIiIs88mTJkyZMgQIECCBhBBO7Tu7u0IiIiIhMPDw8PAAAAAAMPDw8PAAAAAAMPDw8PAAAAAAMPDw8PAAAAAAMPDw8PAAAAAAMP///ggAAAGEmIlglAQmLB8HwfKAhdWD8u7BDWio5/cUKBjz7VHOT3f//Of9X//JnK5UYiKRgoSCMABwCQ2SuRSZU0llK1YZYi7rWWRrbBgCOJAqD0VZpB+FsXb1KIYSwkiNVClNyAxLzFHVaXhQXrpMp9TqdjmjNzZR9aj5WObI4va6mZHU+7QoDy2PmkWua1znGLYxJSmK5flyOstvX9l+v/Z0n73nZl//9+845zu1fwz1O99XN/ys3iqEsoUtHQWLiDAVREgCQEmBI2vw3K1j2Z3cqgfve4a3/udrnXckQQ7jrAM3+YizDi3NAiGnUyQYQRAUL4fJ/gDL/wwt714A9f/5r3/d/yigAkGRiGgyIhQKx4OhQDKwAT4NPBDA3kyjXB9ZY7SYQQBjm67Oar9XkHqtRCMCk4yYEg//vkZBkACI2Ezm5ygAC8sJodzDQAIiWBU7nNAAM+MapTNPAARJwuwnBQYHenAYxKMgH7sLkLgeoBxzYGtTgNMiPJEiY5Y6CNAywgDJGgUKjlESFlkHMCADUJk4Q8AouA8SAUfDLgbMSBECIFomSLEYVTYmES+BhAA8AwUBhwon8Fg5eJc+eQmJwqHzAqG6QBAQL2AKIACQYfcAouDehZIMTNzFjQzJk2N3SQYBoAAMcDIYYzBueIRBfQG5iSSnTSZNJlMnt4roj8MTjJCPBKA8E+R441s67u1lUP6F2ycMhmDw8DLm40yKEgNAmyf//////7f///44x0EQFyF0g45ZPEQPgAkULMdCwRDoWDMaCoSf5Hi8jpc5evK4FmU93WIYtYgcwvGKRCC0F8YjOxmQA4BG1G5cJxNJIhhvhbC6SJqaGB0kS+YrC+AZgn5HCRnkE00jYuJmC3NxZBcAkA7RKwkdJ/oKVQjuGQIwPEYMS8hqr336adRKFQ8Ey6MG43qdfWy7M/8TA8MgcZLhfxPCAFwGP6v/ug2g1TDnDnjsGwLwTx5hzycSgwhqU/////+mnV////8cZ80Kix1kmS54AMDgMCAQGgQlkxyONQ2VeDlyVMkl46QvDa+RNVK04LBDgKQMZFEMGphAqAECmhyydNzJigQBBWEgqzgbXHusoqmkJwCxE+5wiKDlwWJLeJA8++K7jLyzYijSOUhGlMmUPfxj4gZA1WYqUbVebdM6CtzLk4YOYjDEVxwMMJTNAiswBoITgUU804ylVZ0YjDNeXTM1Lkfy+I4NRwIhScyRTgPdjEH7o4zDU3KqLeGwYJCgMaIIpOKAhxblxXRi0M01HDMFUluL/YjX1JajykpGUMkt3GZy1hQFYKL4VrV7HfPyrSm3RSS5TZa923aicCM5iEniUjh2GZyVfd5hr/7rX/+d3eWsf3Zy/94ZXVnAZ//UAAASwAAQAGLzFADKOUNzYQjRADFkTHDyY+YE2SK44YcYLEFfBgQImmQFgOBOwE4nIhyEEkSJkBA2NRk5FKSaWUSXVxuCeoYxEkJmN1WK4xC7BerLAokGgXpxKsfxYVKkS6Kh7hWYUTyMweE+oeS5VxyohWoc2vIuLRX076B7a7efyJUCGrpzP6LmSDmm8/etRa1qp1hOvGZPKtUsKpibtNPbMkLOtf6/+enlc5KWGqV1RXNsZOrjWL019a364/3/j///+KxMauYXitkn//a1U8TMM6zjAqLAakvgcAxkYDB6YsBIXmMfDTMXQ7MPQS//vkZA+K6CBczYd3IALBqkoB7WAAW4mBQu5hjcMjr6fNvCW5MVRWMBiNMPweAIQkAIGDwgA0BTFWMY8wkjD6OAs4UkJJmzG8IC8TIzNVFIMKiHocbcBJ2GBi7BtrGuqCUkKhYALCDrIEXS5TJVM3dMGYFBRGiVlp9GiKmIQgBCiAQUPQTl9UBam7tgqRL5Vda7ohwBe9TNGooBe9x0/0z4g9zhvNL2lPvIGhomshYA/TFYVIobi0vgWKx2WOvKZVL67gyupOR1+5+CuwfBzSI3ek9SVTVugzlsXq0VnG9DlyvfqTOF+gu5S/cqvWeUGN/LOtuznUs2rus+67zXMuZay3nrW7QWAMCwBMOPCQgb1OqDHe5xmZhCZroaHQYRmGBgZ6YUOXFCAaIYIGBxl63LXIpQoSXadtxDeYBET3X23IvkUdQFEkV6CxS2yHqmTCh4KihWNB9cMuYysCm4oEtFrTqSFlrrM3fd+pXD7pyCWRx4cvjT7Q5BcpoHrisuidJKrtekp+3MK0Tk+olncpMcKaevU3M8c8M63cO9u/jvvd95ljlTZY/nXsXf+9n/dY36e9jq/jrn9x5X7n3Xf/VtBdaaVHoBoRV/riAZeaGDZpSbHYTgZBeRkdLmtRyYIDAOOJiUKgYrlAXMLAIIApUBoyEB64OQnOOgqKapqJ6vukumvGkUWHBUK5lVUHEBDBmHNxWFhaCrFG/T8Z4/8NphNf9iqr3LoIbi7TmysiYO2KBYDjMjDlPgcAKEYOx9Ho+PQcWHYpKJiflUTqFRk5dLxUoVTx1A5g/WtQFZBPOP0Ovo4epOOxBwJIlIZBK5MNlpBPj4ULj2LShAufbVYsXUL5wZNifbVy91DTGVUvJmvQx0ufWKqpi7ftHO1ZUEtaohceqZUPrgEwwYHMFljdrk6JjNcXDdikxtDBAiYeHGCioNIB4KIA8w0KMUCwCEIaMDMXRAIzrLoGRLAkeEOQjjDIUJXWOKBXCkMm8oehLLlBgxaEbj5fMHLLhl8GUMGdlOt4WAZtLWByeNUqxGWrzgaOQdYkDAZCoUOWQAgmEQHFKMIgWikO6YFyjODhwXUgv4xNNwcKj05QRoW37HHxmgaMMIGmWWW1+ylJq59XKrGcmiVT6z4xRNq3fSTjbpJuYtumyiSWPpWSeSlLpyXbZQABczYkYyza8yyAEyfMkyfFI2RCQykC0eQ4ytGEwUGkypA0hGwxsBAxHIEHCcYRAgLHKNAWYFB+JBEEBmVjsKAeiqGBqZDZyPBp4EQHRDXt//vkZCgOZ7pfTZO5ZOKzK1nybSPiXqV/PG5h7UOuL+cZvL24AKq+B9wwjQycLCgUUdFBI6AtG4WkRKaen+sVvRgUBDojlYwICbWB1NGzjwL7KAF3mfwEMgs7aTSS1UVWWOy4kCL6hhtHWeVwloUEtYC1lkLE5dIHmeV9YDuyxQxEJ8a5anKag/P0iYCh8rJ9z9cVURTORrEs/Fxg75PPykOBYSPrzttSpmApr3KHNOjZbb3r5D/1v2chtJFuJG832Ipq5Sr207pvRoMAAB0AI8EgI+PMMwc7AIkBxuZ0XmAh4JHQMCCQwYKDJ4DoE7yIRawDAa4iIQSPRURqRcAIAjKraocxkuuYCAwCFgswIFMABU5lpJjv8j0rWpyjixBG5zmdJ7IzTTWmxs3qwZQxOCn6kUolbYhZkEEY4ZXFas0hpc0QrtAzqKDZ5XoOT2UGja46g/YcTUUDFnR2gpgJuCGArrYR1zmYxGZ4fF7/0dwSf5Z8HQjekvPGNgxlHkC3Th/SPmSg7prj6jeOcGw1GPDTZjNbmsxtBTBQYMSg0KjMIIYGEphgOGJw+E9NCiAaQUmF4ng5iYNER/GYqMkhBKZNMLtWuapFrE8TaMtolHSAAqFivGkAkAzy9hJgeoV4GdiDHFsLsVoixvDbIAX8RdBm8oy0Vsp8k0Q2Ehl1Wwo45iel2MhOVRCVhLBvp84ToT0JWN7QXUfyIFIDbQplVwklkgXB8dZMjolowP6nEfKPLiV58KlJE0OtiyjFWhirYG1kU66L6q26M+ZXFkak7K0OcSE5s8V7Ftdk026eStjqPIpWvLbAu32wpXskWsKfwmGLYECzJxUzvFOlVTdzQwZfNJajNhs1RaN5QRChmBFBigKpIxIAMZJTIoP9U1Jhko0YRoI+T0BAgVOcwRAhdJIgoIMskDCEIY+KBWUw2cu60QOXQSEISRaJgOiNAd019iQiJpdpwguNNsqDClYYiud3Uv2HuQ/1EpXyMV69AW4h4NJ3ObkqCdiuKdDV5O2X1yc6QXKdldH+o0PenI4N6HqRlO44UfRnZFwrF2x0rPDiqJwned/IzxY7FFYoLlrNbvDrLxV6wKt+4SMa4Y8Zb4zky1/w6Y6RHSuVivgQIbO+Z3ub0xDc3k+O+eWjvnEAAHMFxvOhUtOReSOPPzPFBlNuFbM6x4MMlMMKxAM7j9MgguMiyWMkQuMIxaNGU8MRRgMGxNMMT9M4yaAo8AkEjD8ZR4IB4ZjCsFQsGQcGphYAZh4IJhCJolypaaQgh3BY//vkZDCOSORfy5O5ZWCgi7pHZYjEXyllMi9rJ4rMqqeZrBn5oasnOA3DOVDFzAbOAIxjTRiIpDKnUEFszYPRZM2JIcBcByY0iX4MMcgBAoQFKTmQ5vwhkJLgYMIITmWOmYnmNBlnKeTKwNABwLWVH34ZI37YmVIlrmcZLtIVjTlQE0ROp1pxrcRXkpe/LupEpmM3lamSqqlsEvvIJLDwihMqD8nF8RVJ0pIRwZmJUUMuHmHDBwuaOlDsdUbFySfXUtNcwv5StjXKTlSSYpOSz5SNlBk3aNp9UVqTf98tRXCAAASXu5hkDCFMxKDIRR/LlmOeJjobNkcd3W1XqzGDS3kXdJxJp/Ys0p6puOPHG4nDDTI7Pv41ttVH49hI5c5hkRB6MQqZFL8ZZZWn3Wfqy2ymXKcXbC5E04duwiqOYc1lKsEpbXtxLqakXByZLCz8WirQtiQqDlVkgRsc4yc4KjzjLKOZhoweKoYbSVjyjtxx1CEbk0dZGKjYUYM/NgcWCY/YfxknjhmPkkyYuYb5gFDNGBoAmVAnTApBDOqLPinHlYBHH9NmGhHoankUiKmeZ8IcAGmqmMMPQEGAQmzeHOLGwsHEXCopR0FJgB80q0Eg0OAXTmQMxM3yAc6CsAseKJAAEGgA683xYCOCQBUEK4CJBooXEDrREKo0haQCFn05FEoZfpajUlrLFL1tLLrq/hhpLDJQwhBK3SQyxbq6Jp8I3DMNSFyF4PA/0Mvm3eIRGX8hmNObMRGHqasxmMUFJNtPwuUtlyJTWs1Ybs/T4SOWT9zc9dwy3T6zq8vVr2O90/67v9fzHv85rDdnetf/eYbu9WeoC4p1RAAA8z4gKDjkHDmOT3pDCOR4KaMGYiaGDwKNS3UuRtVUZUAhCq5IciAbgJ+JngZaZxgApu19uC9X0TwS5aStddpEloY8ND9EtXqtiYkDtgTpERAUhsoYNZ6jzOWBxqMuNDEceyOyeIOzOQ9P00M9lt+/FJPWbcimWndWmxmSocCUqjUi+edpCz41b0h/6TmU33O2+Gxs7u2eMqEzDjMzbiOanEV7pHcvUWcmXzwgCdldZwtqAABjaQKxVTTOm/TCpDDS0ATCoGTJIjTE4BBopTCAYjBgJDIEOjEUHgwnjA8MwgVgEAph+BYyEAYCQjBUwYFoAbxtSgRHmrbG5kykdR9CvzzQCPWGGSqKmMzhG8yYheYu8vemCFD0wOARvL2lmAdxDJ+YFU+JXZo6UtfZxYGe52VItkYSqOSwzOQdAzeTVMEY1rkp//vUZEmO5sVIzpO4ZGLYCznRcymanm1JMC7rKwqgqyeJpI+LV4yMCOCgnlQQjLdW6bHoJFQdiThBJg/LISqZKyQY0f+G22PXVqYnH7T16bFs2pn3ow9Z1cGq/wC2qYfLcmUxkFkscnk/4AJgEWmvxWb9HB4onGxygZVHhg4fhhsMcBAx0QzFBTMBFAlA5gsXGFxOYWHxgQugI1AojDICMMhEMRoqGxkPBwOMS4CpkgpiuIWlYJcVOcMkMN0tYCBTIZMgBFY6bhANCVtgwUmvBqwiTEaJlNgAowSghJcyPSPS8lY0k2UrNbV4pIylwLOTY6SKwDNTrxRqkzYCQnRLGCy4mpoyKAaLCxVWMhsZBC5TOsxiIyQTWRkJCeRMzq4NQudbFppVd1VKFZkKr/IwjW15b41d3eV6+ZL5CX692joCUEzejg/vOg0OWox6Io0xI8zVEMx6H8yUGsqlcDRyKg0mRgahbGAFZlVZOnMGkOWFOQkQLMAREE0xJQyD84isqBjHTh4KYoCuo2WT1IKqAAVARgIKLBxneMXBzrejCpAKaJpgqpEg5oANPuNOh2ZCOCkgIEXaL+thBABWSWZWmmYNGpbLeXaiKwVnCVLQmSxkuw0m/Nxd/2NQ+qFdMIfVpayINZrBkQhuMSm3QxJnTM4VEXbh6PS+pH4Ff+mZ9QSq/Ju34Muy293GxWhqYwzjmFzOxbpau8JdTX6Wdys9s48wxy7lbu/l+9fWBegi9eML8oqrqAGAkc4g00kMyis7Qo1js0YwwpIODBAUqgzFDhkAsPPmWCAkWBmQqRQcYeu5YzcUqQsAUAEQWGUqEZmsqwP0i1OpCsBgJkyCqDr2ofqBEgNpTJkHZTEyIKnij6yx13mgt1bUu5G46iGkSMqQkh4mt543muFMkaS7zIqoiYlS1wKXigKMoVkTIwJF8Tpw+sSW65Tql8YzucyohVLTmtnWIKobl0L19S7qCtUAAAFUxA2OjkTP+44bkMXAQCGiwUCTABPIY0CMGMGEgYGF//vEZBEOZa1Tzxt4M/KYiioaaSPUV5l1PG2kfMozq+hdlhrRukwUuwoHAIGJQsDLCkqEbQAJaQLykqWmFlpJqkdoHCTCATjAlopeVEtRlZSNjOGNFgSQrS1Dlzs4Q5syjbS2EvRDFSvBFDKcI03OQ5w7clkzK4vZxsUcjB0wgCDg4yeTJwXYbSKIjT4PtJXdjcc6yT6ekYlBRpT7Vw/749Z/fjPtJf9/83M//7M/LeWBbvDOZEm/6AEAAAAIUwwGMJGOOKUOMgHFi4WOqfAycoDFkTIgy/rhNGRwSBDBzlx5OdV8riErctQZXqwLPlQsSaYk4/c3LbLTHdjbOXbhvaXlEpi3R/VF31i64GEAoIIk6MaaZRQNKIDEkpNKGVsz9dpJXx1rr3qzV8rbJOGfGYzJKzTMjXMidiX/zd0hb7vV64Uj8ZHNzWsfYif6BT8OAOY1gZNFRD5OM4WdNkKzOBowoSBRSYsEMxIoMv2YOUAQBHQJMsOJCYKQfU2SuLJMRUgGAzTGxo5pNITS4qQqlTO6qpmrLbjaxIgmJDbvPw6sdZqydtFPMaYLONQg9xFoyGHIKl1M2QPgOIgNCEULCFA22SFYiYkwmXoyVYD6ImnAVo+04lchdq8IxvahGEEDhQYAMjxklMMKK3RMaXnCCyqdh44VV1oIMGJAFsypUYkyDuRzZBR5N7FCGQ2CGCrxGUHvCxBaYBKqTAJTrhCDzjRBbZMiIWmQIZKK3HReWagBrbDauEXgygjF+vCqJfIJPLyyDA1NAhMhHjLg9gqJak3HL3YUiSFvaIHOG7SL3bGHu8xqGyXKvHjJZyDf3n8Zmv31+/QzbZtVzGJ9+3d9+9bh9fMa2z+Ku6LrfH6SLs5epMWxZwADfwlxAegAAAFz//vEZAMCBHBM0dNMNTJ9SWpNYYNuFLVBOm3gz8oUpOi1lhnx8/JAOME7Mxdo17UQFiY6mOBABYCBgZE0tqlqlZDb1qtdyVwp+nkpnihThuUvVpQ7FgJVg1HZydFdQHRWUI6oaKp6yvgVc95dMrKT6uMwRNDpNSCGR6oqU3wGKd5zFF9jiSR1RL8N7aH5IqCWyRqvu7nlKu7tR3ztbNMRVHebnD5gL0INM/LfVQADEAAAAQ7+tg5QDQE8XFXhF3WHoR5bJApMB3GvlglLwkqeBEPh0hQG5OJtGBDTFFw/fbRhU+ShOJxWPTpREuS3WjnG0ust+kfeJWiKja4kypHNfzaXVVRo5rmCU0jpo0DAQECq3jMaSh1AQEKUh5kWS7nwM9IYzZGSfqV7gDAcz8mTGxvpCeiSGd0Zog2YgHyEycHBQgDgoiBh0JC4EDQcWGE+wUAlvxrY0hnAICRHbkpJ/VATOYu6KCYiDUx5syasENMYXedl61LVgF5KJuQ1N8VnpDvFRrWh142cNjooGiVmG4DjEYguR1JdDVmBrm4cpIygYtrTVIMPGGHsURk8wlaTMfNTtZPmc1xPfs3vvm/Kbf/2bYd/FSgVhTZHb5ylNgCosAAAAJTgusgTCJRWALGIOAo02qhKpAa0BgIJGBo65GDPa0IdSIB8HR5LhDEshEI5J5qPHlxCaUFBYdJyoaCKSkPYlZqIzMJAhOkpnNXOyNpozMfd06PeH3FnY7inT3oakmig22xVaTmO/+z49Vk5S8/jytVfW3pmR7qYSRA4Gf5kqGYgAAAKeBpskeZiTj5isqxECRcUZDQlsRZ0nInWr+gUwdNaDvxBoTyzj5xxwIk5UXZtFn/llDCjEcj9E1GFRiIBJI4ggknYaeIIqFGO//u0RCYEBCtL0TssNZJ+6VpaZSOoEJUvRm0w0UIZIuippg7Zk0MSw5E1FiRxSScxK8cvLF47Facd3kkcaYx2JpyV17H/3Jz2/ecbvud+33/2B9BO2xnpEnZMCEAnRG0AAAFvfmCKfpafICZBcyJwESTsg4eBVrLUoqIRsyiiQjCHEdOGbceeiA5G4FlocyNERYTq51wVCnG2cLMFILTFTdMSYwpj4uyDuwq6CWfer3BwwetVRMQTEtDYMTRXaRN2kWhmJJQjK4p1pBuTKU9u1CgMigcqBRkTv7Oj+4AAqXgMYESw1Rw4QQwg1CQrQi+5qA5LlDmq6LLOhx+mRzsIVXEE7PBpHMeBxIh2YmIjRkAvjuTXAGGSqhiDckm6If0FAPFxKXRzZ+bWclOzQZ6cCqiUOWbltKVJOdD2yccvUkqk/ij7VaULrH2J0yoe80yYqW3d31pTfKdplEvDSpApchYBoAAABKcDzQDHBW4aRIEEwgSBhAXLoKgkGqFG9JJqKz2xKwrvWv1OeQM/UBY+smGXxbV6Yu87eOQzJ4R5GIwTHPCSActBC4Q0MmMNGS2KFyJDg/5R22JUtj6kf/jlw4UsQOGldBrFFM5R2Y0iAy3T8lEEaLCpVe1J9L2CBLqcQmFndlWb4KoQAAACvBzguPJBjhKCDEwM6TPAAIXrMWAyEDJAO0oahfDzH4fRPRkTiQDmuWxlJoT8fh0EGetg9BujoRirbTfWShWXahVg1yyL0WIn10MVl7JPTMzKmWVh//ukZCwGJHNNULtvHGJvxTnxaeZuk/EPPm3hLclzDmldhiUok7kxLVXGtHVfl1SjmDWDsfQgrgoiBAxYlBV9n6p9KYqHqNDjWmWe7hi0WjEJZGeQZqEJHblxYDL8AA8RYgYcCOZhRpiQKolMS+qKBb5rLhtcDcMYkQ5Rwp4qTSQyw+BmqtOltwPgiidK9GIQXJWicH+dxnijB+kuLgcdYRjIadb6LAuhjG5TtTjKgipw1xDl1mvdWkoQJMGlvYKlkinxRkq4+/NM9IVwOQLDiDk+RaNMNDJRIwYQKCawYmLmAi40VIFGBAhj4K1xbLVC74NugIZSHPNsyACBh7WEAcgLBViQ2T4Dxl0FnsQWKzsuWqRiDB0PH7iUFNbqvorhW9cjjq8LoKZrCQ7JLlJJ7UTCCoceSznRaCEbaIEWLpznBcnQpV770u5VqVfaTuN3vqf2mVlIpbroZkrqWTR4GerWL5VaErf1+tQIM3D2K8ELlKDxGFMumlsMPdS4fjyXUQhFIwMyqLyoyHhFYtGkJkB1ccFR4kTZ5lHsFkJaKngMoWjJ4H2gigMtY9AsLrQMa9F4PQ6GRLRpCLDQcNKcuKgepLuxHdUAABTgRCZmhMbiyGBZpl4EBBQyAAMQAzBg//u0ZAyM5KRF0JtsHiJnJOonZYaIEmEdQG080wGAkKiNh7FIFroUBE6DFQ4GAKR4hAAwHQXDg5JMLgwKCggKYa4aAFli4WTNlXUyNrigSGy24A7XTKeJkLFW/cUg1BslJgiCg1EpN486bgsZWu6YWINFr6tbmrbtWEqGGDGJEk2dVGdKwaghyuweMae8pk3DSF8zyb7cOdVn+nnZ/GW9cIAAABlElFRQVEf1RgDI7FoH3LXw60yVQ82doDvpgO2ylrjG2ycuLJCIaGYLCqOjgQMJguOSaWDRg2WF0rPNicenTzY3AMlyCIeTtRam8mW1PJpwXMDCoKJY29gsC+rLpDLKN6r4H0AAFPcHLrmMKosmGkk5EHASIUXNMeGVvMABCAIQSeIHEV3sST0awi2wJCWWfYYrcMctSXQjMbCCiZFKpVcdRsKkXE8QdpSJ1nFiTxQKmdXpxqOuGyN6dQmAzwlO2oHIksAyzD/6OJiiRREaCjCcEcicQR7b31kTDlzk05sfxXGwnEwRzmabUyi7FV2KK0/UqBrQhLlTCMkizwAlaDkDIHYSdZWqm2jNScnSY5QpovoJuiYcQF1whllbpiKomS8XyCFpJUjyOKQ5sHhQQWgbHZIcWm2WdZvG13PNehBggPD9Q4sVQOStAcJwfamhITmHau5H36EAABXA7O4EagawFGnKpQElUYMTGjBg4qAgkVJNGEggKEEg2sqlXmzBMh01WI8IfKgSUBQlIlL0s2apAqBsjWsrxVBiyVDM//ukZCMOZJY9zxtsHiJsxIoHYelOEik3PG2wekmoEygdhgpgX2XC4zwN+AQDYeCQPIuDgnjsECZXcoEwfoyw1GmWwJF92u1tiBpCJRcbALEu8zQ4MZsyMGNM0plUyzEHAtidPZQJFFalWoh78+JNrXCAAAAKUIbDh11EoktUzGuEJ01UtywCpbFKRiRWoxDB6FpMkhLNTikj0qBHJw+04vm+2l1LJdRX0JCVbYZDBMBkoQSkBwXKmcFZPjBVSSiLx22eDp0LLNAgdOXjibqS08uH0h8iRetL0cWauQkQpwL3RjhMBRgz03MPKTAxlK4MFxULKEcxkDLqIIl2u0sArKSAbBliP8BAMFBK1kAAABVMhYcSHaIBgNO1XSq7rLJYi6zJGJtdiatigdpVB4n8poXu6w4f2gpNgMLHDyzq9QhNbZDw5etRhl9ARup0GX3FZaYe3u8Qvh2G4E0PNGMpu5z6eR4Jcm3+oUovJ9aybBDlDcQjJmeEMTPQGslBpo8NOXZHm2QEr9mICftdUDvmvavCHLBsA0D6RoCwgDyZDkQniQIaEkJQvEgkCs7MCaWSAuH05MEN3V659rMGXGec9gwWRJFnWsKDTg0MHAshph73i5ZjtzvT2aEEAAALvARW//u0ZAOG5G88z7tMHiJmBoojYYKKD6yxQG0w1onzJChNpg6ZE0wO8mZtGNIAJYAhqCwVEGVJKtW+gQUvW4gEamX4EAVhTaL/VcluNCWfLuSNQ3pnaCgV6niWcsC30VWGZjDMKibyCU0B1AAwP4+jBk6Io+SfJFJLPXzVJSpcXlzupde57AoXFwYgHkNhDc0JwilLcnIzhdplBIJRBkBZ273f9iyy/PbjT9+AAAA7w4Q0VdwgK0RHBbDLldImsPUMWq1Fpb3UcfddelCgixCEPi6NA6QKRUoKBVQR3qOhebuYD7FUvEcFyY0vu6bKYtjuhZe5DOVyvolC3nO8+36I1VuCUyVoKALcuxvFE5zcNIqcFODyXDTiiROcsMmeYQCTFGkpJxIeDl2jEBC0MEqjR+QAqxLLRNht0WNKlUtfJN1fsKXPZmGwwGsMJIakoER6fBo4PoSFV90XFg+ULqjotPzJpFjep0bSw6WMaGMnudqTb6wod3nITsRPM1/53vbUW0xwbp5SvENT/oY2Z/6LvEBhQ8YUKAlJrZAkhBzlgAKbppruR+RNTlYbDzFFh2dPuxtQSNtYhpwKFRly3VGgayeDUREyAOAlpR9efE8SQF4UwbmRVFjxNXK4XHFb7bf4RsfPLrOikCyalI6lkeKQRAoRqsnnzng6Um6MalmcsPU+bEIYLiPZr9gd+wIAAAu8HwGjxACQgH3BVMGF0nVNUckJjaCAI3BmtoIdTl+AQCUjcjjDejMADI/FEchMy8Eg//ukZBqKc/Qr0LtPSvJ3p7oTaYOYEJzHPm081Im9GOgVlI7QeF8ZzGkXRPVQlD5Ra4Q1HpoyXCeLHiPUVEKBiB9E+D3U1BF02YyjJJVeknVuJ4oRZDq/ZEhoeS+VWKgN95nKvla1MbCf+9f/3lAABd4UtMSGMYIMBKLKCSQGiRIiAgQMCpXjgdhxd5ECokgxOHmRsrdeONDaELiiiJQaMkI/NCIdHTsBeEsYKjKxZOwSJoGziJUsWEo/RMn3LrP76uI4fyR34tnplDL2YdsM3PVuF9ZThk9EGTzgCha4XYwg0XHepqd4O1dJrRurp3hJEhMCKCEQCHAQYUBwMpXKhmkCIgY8LWUsRPYmH0yZiPJap9GDJWrYQ3YQXhIqI3SAHNO6PdfL6hiTRK7QpPoFIOCgOVpTAJoBCw0kkSKJLrOq4ZO+eg8pC8E7UznqrnWRJhVKgZGha/2Tt1JUN0lsf94tKiqIUC+65ysh/GmiEY4QkjDNKHSmgq/fpQtahCQAglFEFWasTfFpj4MHpYquVms0014Wu0bUIpA8pjr3gaD4KC4oAYVAFFDAfDAXs8GJDVHH0zLvEXzYjOFzqnD+X5fbeoAw6cMlcXoCqArFHDHHUH2MQm0kP2JVAACe4OhP//u0ZAMOZFE+T5tPNaJ0pEnqZwwuUq0fOm2wekmTkWfNl6U4McFONKM9tNuaDGitroM9UVbiAgLD1zorrUcEAiV7sDAIJ/FNmINzZyrY+qvowXleZ2HoeBibaSA3zPQlaQ9WJ1coQrXypOWVXKdzePlekY6wrGR3ZiFJfIcNeNjUtIo6iL38avLsT5uH09w1y1fNy0iWFwgxsMV+yDY5GOxVUWMI3vb9AQAAAAArwj2DEEA5s/GSOoGoMFlAiaDYcRja1ZhvV9KAKGP+76karXH4Y0yxbeL/vOJVEoXrhyLAnCSKA9iEzTEUUHISUwuXFBMffdhpC+fnHIViuQCUld/LR/+TyeTFmW/b7r4jD8SG7Wf5KoP3tc+7O/9kvcHHj5lpWakHmPlBn5OZQJltDCBYw4JCCIKjBasGgQ8OBwcpiv9JseFkvFnjwgj3CUZkdbLRSzSPKpFTJMQ4kExVuLTVF4DUUhxYsDNBjj+rLZTCmYWnzBFODeY7xlA7q8YrD15x+CJyv17FBBwuuJBeDUE+nTD0KE6WO7tDOFBY/DDjoZrWarkaE62i+4o/tDHif4wVcEJZoSBd+QA0NBMiionAhaksD4PIHdXiwFmGCXFkaWfSMJaQZ+4IFClyaxlKQsGaMZvMhPU+rnMGgvzJtUFRmhflCVhVREWRXPN64NGjUXF441Nmdl0rtnRQGgtn2YbTqtVv7AAAHeDjQcMty0QBLSMglZDsvBLISWIDF5VBENU9lzNxRlT4FgvAfqUD//u0ZBSOw8EiUBt4eNJ1RjnzZeNeUTzvOm0w2gnEH6fNh4m4gKRsLkJKPlbLcHyW4dTexDgV6Fv1enU8ukvCY2RGKBDJ0czMz+HtxY9RKzy+NaUqCIVqtZ6DWqXfTBQG+9wunnHc9PxT/9aH1Zz7f/v73QABDvDVTeqXSghMYA3TzSIMN0GLCI53UWiQiHJ8mIn4vHo11YS8uYm5zptCVaoT9UZuO4TScDe8ULOMBuYDDL6Q2GnVW5ErixWEiZhQUcGIFOmOow8N9yPpelmX+WeDWrQ8TAsp/yTujvZdu3HYkK++/nn/XgFuDoqj7ZjiaT8MzBFwNWMkXIQZfAYMiImQhwguxMFGra6GulymJLXRjXowdvygE3pcVNNOtQZ7S477uekJGIbuqErIU3dB9FbmINNdqrHJ6MOiSWFZMFqfuX3iJ+HplOjAFJOky8I63n5ds+/WWl0qiefEvm15+RiLJYKRtEdBp/JjCQv78+b38MAACXh7i3AUCPtgp+1ps8IrOWmUsAGBTAYa5DjG+ZMpfDpRLMdRiEhZFEWJlZF3Ba2dEKw6E6Za8dZavjwO+AzJ5BnPK8a4MXFntbbhuenY7sd3tq92Wv5mMCBHVlIqsvQrTnfeJdp4HFouucpOKlTKlQAAHeANQAMxM3BTW2EQn5lZIjYGCI4bFvVpGGDpCpeIc9MkXAK4TlBTlyJ9FajSQCiXIBRJ2hxxoTYkh1+g58sXY6L8MgZI9aVz6rxUEaJBVt9IvD1P5PVlxSMI//ukZC4P5IMzzpt4YvJq5HnzYelsFAjrOA3lLclmkShNhJogDNcU3jLSEc3RKnDHFVHzLKv/1P+95nJ3f7u6Onx/CFNQlzcxLF4pf1TeGfVZ+PjDuV1PfMAAA9gBGFnS9ZW40uLwo+JajUSgKl6ZKGLcUEzAMtNCOuCGkYLuShxP1AMqVPovS7YGM8j2FucnGVEtjgcyGNbIqT0aDoZnAWFQICrs4s/PNz/jGhYRgQusAo5KFWg0qv2B58u6Rsu3upmKDpAo22ZORRjFTgKqpi5QYkTGLAyAUeODHgMzUjAyWDikx4oCKDXxOUkaTEizPJTDOAMWdMdct2SChVtf5AQo894GPgYxDoBLwSxUKMrppJJzJgP5KlYHfUHbuX4XhIYDirL3/Xe/DuPjD0Ycoo/BzXLgWB7z9IGS0OwwsrcN24RuFVOpnV3r0/yl/DP/NwihLCw+1CvcRsUeAK32OdE4UkMvCWgXMrCUVbAvNtl6rLXq/LG51XC9Wg321lbUZYHh8rpGAYnEJwECNCgUJwFHJjKNsUrhUkLshkKJwNCizkfFvDUuuahIOHLAm807dkThD86m1v4FarU2hSoAACbgH/Db8TzWyF0ZgmcgOYAAHJhUwDFBoQBmQgYKQJhA//u0ZBEO5Nk/zhtYQ3Jlo+nzYelOFNFJNG3gz8F6kKhNh5k4kvWXeCiQawgMl6GDBsVkKDgG4P6LqWBLwmAL7JjMDfZuKXaAgkIv5JFVFHd/H7Zk7yYTMl/O247y0FWNzNIs3FvqGOyoFyGBUTkiEIo7og10RTzhkir0lpwsEk8j65NpnT9Z7Ow4Ltsi1kaNEhf+kucqX2xzs66rVYAAD3EfAqi/onWHUDnjS9ZWtc0jBhMIBuPPQVI8Uuhp2nWe5hDsDpgHRIP9QqhzPTRjy0aYjxRHscHgSGwsiEDIVmohIXbjEB4USGDp16Q6DzF9yQduSc2dahI08Pj/F37wqyZUTCnBzuODkkSpwNQlmQFPApZFEExM8MNGTFBsywdNQBTPwwBBRjIkVSExALM5wSMdKioaYHRZtQNAGplyQSkxibkDhsFfCC3FJGucvp6UwILXY8CXrWYOYCr9qaYLQ3osP68LzuLRy+MxqDIpNtrPyWTS3eFFL6k1cj5h15KBye9kPkbo4g7eWR2b7zr5l4rFZGd3rx/nf7/+lmOUWmdZvKlv3+bsP2SU/C8S6YKgBqrNX8vBarO2UyJ8mw7CcDBSCoYpms/8OaIQ1dvTnXB7OZxsch0Il/SC0tSrU4WaDkAgUejB4u8j2/h2LBpbAMomZPmNmUa4oOFmPeqSSWOJk4J+y/f6WQAAHcAhHN0DzDrgyigOFGzJgRcoIBR4nAySblBaR5ol0X1Lps3NB0eUiocbIKnWg5LeMMWDQsUg//u0ZBwO5FI6Tpt4YnCGR1mzZYPCUvVFNG1hDcmuoGeNhgqYnBALhNzgaDHXUe0yh805nClAAxxQFwecSFVSnC44wmFKjjbBvp/YvuwOOEr6O5zcrK9X+y0zO0nsg+u1avFec7vzOraEYx77HoBliDWiNXXdewAABzhLpTAWQAiJmNmCQcYRtYmnsTaGOogakQABwYMVAGeAAtdi8kel9GGNF5wGBw4jA0hSpoaaKrS/zepqN4qWEK3MRbEyqTgLUVXDdxQhl6SWvMVaAffAklwwkUQzmIwTnWCCapzL6v5FsGLVFEF0+yEgrs0ekfUM/ltDI3tYPFiOsiREAO8G1VC/E9NY1r0VXC4kDHSwpCApuIJQPQmmQEmEIlyALE5ZbUbCmmSBGCofl3wEAxqgYWU0FW41nBgGVsuQkMXYIiqoq20wlSnqvRg6/7K7K7OnUeOG4i5UWd6YfuYp3DhmLEHiylkUD0wRYs7g1Ue6+t1aPaZY6bHzF4vLzHfxzz3azPVRzrcTPNnXXd6qi0OdeaZbUc0X+JUgcYvhmwOOkhgukEDAXllLrZ60sYWuhdb6NNjcla1G5e4TZWauLC2/EhDViSPx+cFI6JsCVauDQwgLVzQ6LRm7Gip50nX2zVaFs6LuSypqqHQrtRdeRuz2XfM5iRt12BB95gVllBHq260AAF/g7DE+HA58A2B0ZsHEIiiAw4IIdgoI00MUXGLOrgDBAxIkQte9ocBtXLTOdFkoOIshfzV1wz028AoJPdSq//u0ZCAOZHI+zZtYSnJ6BhnHYehsUFDHOG080wn3EabNrDE5UO0uZ1Fb35lpMjXAGWGC6MTAxNKQUECI4NEhA0rijlD8G02bpOTDPbNTlLfPM+5Ut1zEb9Kyrf57+W+RqfnbI8TCS72zKh/mpOi2Y+BmxAAABTcFQQtoN0TFMsgBZGwZiD3o6pXIXpjpQoRkrKglZ7uSCJsLOLoKQti5jdTYNhdnIYbaTtRO0Wyl3GOdBvL50NaujqBYRTJeWCrFGs40sx7q+iriOqlWmla5lN4qoktcQ2eKOYwjf57qlJ/y1fDN//gf0b22+OwL3B3S4PXhVUfi4dNuEATDmVzhwIUAJwuGqQKBGpO8nGx+nLgsPQoEIISEpoigQSFnoF+ViaEwLwaysC8OEoyeWMohCiXDwpFc2ssRiy1qhgZ1yqZLsz6NqQKI3EqgtOMZNpNfelufLnGZiJv6aHf33/WtNJo1ZuLv+9vbdmqqtzv0lL3CJYcJNGiTTBoYwoALmTSQzIGjYAQrQxsNjYoWvRGe9nKxlLVhnWaKy5TJnaYLN2RxN02YtzZnIVbmsslfV1WbL3fN/wJuhEfGQ7CXCZkkckEndWn06B1jJ9kGBxL2A812utgsb7rs/RrX7CLkz+GFg/9FTz03GT75uZvZpQCQAAACn4C6g8Sk6xc4+E1aQRLhARgRVUxREoKUoCbrhT0MWDWgFxQUBsEb1USSEaBAVNhjLhILsgO00ynMMLgAZGEZZcjOPAylwh8ZCC4HSjF2//ukZCmGxJA+zdNPHTJzyAnTYYKYUxDLMG3hLcl8jqfNhiWAp0Sr0qoZZXmGCEvx2RBJRhYYCD7xwpgwIGOYzkSZvu4HDOvQ73HPT0phnLMCMW4k1LL3k8PIGIECoiSeh1nbAAKn4QzIQy8LWPBi57bEK1VEH2so/oOl/y7LXE4X3ib+us/kOMIW+BYC4ALI6FlAeNz8GwJnxJBGE8JpikMzuFAMjNGXDt48dZ657HFIdHGJGOGUrGUjtarXR11tfTa7J/3obSHiowEZt7aCfx+ntQxGelQ7gc8HotmlvpwSAaMtCA5BQAYWrGVBJkQkBDUCkhlIiwAeMwLULtTkMolcL+JBkUDsIRoKAJHGN8EJtkRSyZaJlK74YHRqNNbChEFn3iCdTHF6pDLMXcSlZdAS3F2diUZd9m0J3DkRuBtajCqCy8CMxBlO5s3q8orX79ZltwniaEpbLD5JNBYvaFz8ZjLTxmEaVq5k2j5hZEAAK/hMVHkSoXoJChio2vNlCY8fZu0yqyQwXDEMnwzNY6dAaIMdxM0GULR8oHAgCopJdGR5ChRBtEJR6jbqRpOBk6wSBgcbCc6NE40vygTYowiWtGa2EUULZvQljKdFigAAZfzjhk3FtMMWjmhY5gbN//u0ZAiOZQFSzRtsHqBeg7n3Yek+E10zNG3hC8mSD2eNh7EobNEKQEQggrMjDgEemJjpiQ8HCboInmBAREOg0HGQAuYXVVmTTL9vmWgh9hQcGs5ZG1wDDKCF8mxvy5r+qmZ4zJR9XEANfbBEJ1uj+4Bi2WzrrIaIe0yxw8utNSqhLz5wty86nxnl1nnMpTM+24HgcCR1plU7eg+0bn8IrfymfnIULemL3RM2TmR5xxv9+4oEAAAK/hhgcIxGHyO1Oq3L/Gib57F/LmxHKnS/zne0C1rtEK4yC9EreIE42pgVjEb3JyUTKD4oKggbc9kuvYmWRIGWJHjbACKCpqJpcBklfgwlV/VKw9Ds5QtVjIonUbeDFWk4OlNugzYmM1gaAIAYmIGKjZlhMvQw4QMNJAFwYIFDmewIMrejyWjFBvEHOIrsvSXeMaK8IoJIoS2z5W5Bhby71cSNK1RdT76OiztoDCXFYk/DvyikMEIThUOhwFhFYsWH4OigoKAkaIlMeIIuQKHM9XdDrb+44PNDih7Laf7Qnw27Sses1PfUz92bcPPLS02x/VDgFWqzfxJFkjIjM4DDgwgKh0IiMeD2OU2wg6eP1mIK0mchSjOF0zPniEqZQlkRWUhbUnxdOifhX0RAaC5YaE02EhOh+TaPOr16wQm1vBpTjoRj9nQJREtgKN8LBYsOSJ6rtL0rVMqi6AAAJcBYqMqUTr5wwOMNtEzKV8KEBio4ZWgGGJRlJoHG4AFzEBEwUIPhgM9IYQDA//u0ZBeOJPU3zBt4S3JghCnqYew0E2VJMm2weoGiE+cNl5mw0ywM8lS6BMyJIFUpuDkt+Dih0Ezh7iTAyJHsRwQ8Q9laBl1Jou0pIvysI+j9wMwSdftrKw61b9q1HcoTIY/hk2PIjpKgkgdTLM1Yvms+GR8I275NpV/a8/n/1j98aDVKtQOAXg319DB0yNY7a64ktAAgAAAW2CDxatjgGimaw5ZLNgvRKHGcj0eaFhEQGSS6JQsHkijgJ4SoA4Akt0+OkHNWlotL1pXUkS/noGBCRo1rhl+xMNuX2DnQgxYxEuRD1K9o4yJyqhBLo4uO1f/9Nql4NzuTh546aRMRFzIzQFAyWAcJiy0aCGCERMcAVYF3AQUQhaEIR+A1ahkIZFA4JCH/dx/n0IghTFAE3qRLPHcBQcna3RKV8UJC2HOZk9bhPivCfYau6dlgMTwWDr5SeJZmO3klahmqd2BUtcrTedQjOBUtprMaFe0/aACCAhIUUGer6/e5ZGuzIX+WZss810dFeSwlWXZQUhYUnLQrcFxBKsfZMMp12LoFBgSwjIkkkLAwBDiX5AGQfrpoISWFjTRcVhHLJ/KVXwEKSx4ngp0YpkKQcIyT8L6yGWpAIyNhMqh4PRBdwWiox/nLb3X34WGwsHgaazcLxe0UI6H0NdvR6/+mAACu4Oz1NU8N4zMgZMOuAIsOXjgwwA0wo4vyNAgakHIENkkVIoroqrUU5SKC4ltpLKcQ6x5LyLq7Zm9tLFGtJ0JRrAum/i9n//ukZCQOZGU0zZtYSvJpRHnTZeZeEzFBMm2wekmXEOcdh5l4PgNtGcSmNwRB8SiswGyYiJTKhltG0VxyNCyiXyUYKQiMILVevkE63XSl8h0lpSalbzh+uWzKbn/+42v2q3kKuHbHi8EgAAV/DIQoSc7QoWMHuqgwreZAsrROehGijTBQq0wy3NjInFCt4RyibGJmuloSSY8s7AiGDnW+T6CVRpRo7I0Pnl0KXjly3zO1v1q0AUHSkBrZJyRescB88CLzTDZgXQRsKIGR8VFElnxEbuD31I2EvMvAzaUM2sPMTIJKVQcxknMPCiYXEAQjmY4GCMALSKxgoBMEDQsHskLfOIkSoIJA5gQAqszBWxwnWY/I3ldhky8XIZyrAs+XNYWLDzQlpx1+2m4uGdB6LD0cRxXPsnC9MpIDhbO49cyrTrgdsYEOD9mMz3wweDbihzMRudnJqml3pqXWzhOX/V9FHP8hZu5HQSpBRAuwT7Ec19r5i6cb/JBFpi1Sp2kF0cSCjfQ4lRPCWHWdBNziinUoU4xKFvfQbIS/IgfjtjW7vVCjEq3vtMqHyK88FPPHLzPM4ykhwLpItPI3KyYqQDYecRZFVkbJ0X73bZNNgekG1QAApuAFxmKnR1poYJKG//u0ZAcOZL5RzJtsHqBhRGnXYeNeEVzJNG3hKclvlOeM9Inw6ogyIBAsZINGBjaFYIDUHzABgveXGBQQp4AhCXiCsOJFEoCnQ+K11+p/pmt6NAWK9XIWuX4AgYo2X/RsWin07C08H1j1e1Dm2pxszuHByXispxtBMy/CYmrkDrWQL4EdvhPatonMhdntna+EhtQovlWcLpFA8Q5qkt+XOUy/u+xvnKYJCYWdJ1gIEAAAV/AoFAAapDcwcRYeGlvDwbEMrAoaHG7XZ9n6nVepzcP6mT0U0dTxWJjrAL85i5wy2UUbhDYVlWrmK44vlwETF3plNEjEMNOPg8Lb+wJyUc/pbUNLtvG12tsPN2uWJlPwdwDDBuZ+5GBEYJDyIyHiAueCiBJRjQNEjCFUhZxuEkUmQLESqUCC44HsoIkySYrxLBs6fxu7hwygxHVTMsian4Fa+lPUHQ8GUZ0AbQbJxKJyhxCiCg4Sz5UkYDMTJgEC6LmUEGpK3Wxglv2HSSyPWby83ZLuP+cL4AxjlWnhNumzAuI4L785nBy34LAXEJaHIIwM1AHMhA8i3PzVLJDCDp5GEYRHBgMihGChVRCaPPGohc6AozBYrHvTFB0hZJCuoDEnQ2WZlWfVMtttnQYj0VGXOAoEHJVMSVSGmj5g8x+KXEqYRQAAXsDoSvM9EozEcTAhEMSL0wuVBAQw4WpHkQ/YMY3KAVCpUCwGAQDiu0EmS5PixJiM4NItGXJWr+KgW5VC4sUXIqxOh40mEylA//ukZCUOZOxPzBuYQ3JdxUnXYYNsEvFLMG28c0Fyj+dNhiWg4nKWlO2vVaLHVjM4fl6oYZM0lzHGuxd5Ieh2/IZJTAuJE+FRweISrhcRB4eQcIJou7EvMMq60tFMv/fff/rMKZBTyvMdVUDUj6v9fSK1Hf+MrXZBgAABzYKAliIWQBSnMCHdzEvC4SYLUUEKRTssVAMVgtA2tOzUvluI4Pz81BsdPjZ9yAzSnYgHD5m26Pi4vnCWHy8AqbmkTL+fPtrZroLEsMB2cFK1IMf0NIfou30aTLgbV6mUFJ7F6ZCRGeIJrxmZMaGVm5gZYasJGKBJiguCggeKU5AAFDgIOBCID3rsTMJAIw4HL9sRDA4xnDoAOitTgozzQgoEiYZpELG4iBqOy0NpCS5K0mxeyfmIs2YmNgVJvs14VHbbI3xHDtmoU9OIUKGQK57Iwn5AxOi1QaEZPnvfPcmIlSf1DOXPRsn7ycKd7xPu7i3PxDJRIx8AUTKwWkq8UAtmGlTJ/F/3eXODpLMQ+WH1wMDuU8IZKRMmJ8aphOeaD4Lk4jL6yos2ZiqSj8Fm8ze+XWmHJPvqUVBXuQm5v5k2HdJNKgsH49ExFWABveoAAK3g30COmXjd2ozgDATYGN6RZho2//u0ZAsOJJZSzJtsHjBpZjnHYYKKVKE/LG3lDcloDudph6S4mwKAZi4CJAwMCwg7CAlhqI5blf6XAkIJqJytsEBCVzKS/LsCMAbRY6TBbyRr/Yaj83STQtrMBQaMQuXBQmL5g4TkNa0lHJBvCudutVHsPQM7T2r1yu6rlnF0/+/TKM+FBAoVOqsjZXXPhXVennD7/Nm4gM34SvFBqnH25hhAAABbcDS1jAfKDwUOXQCoV2lZkt0aHUTGXi+7hZSphMy3AlD8HosAsfmYKiKSyUTDhs9JpLQMaMo62Ccx1ih71m3nOd/+mvnIuR96WferN/fccvUzrOvfvP3Q4vVj+3ep0TNXlZ3N0+yZMDnUo5DIMDejd5U/IUMkDwaamEgJjhuPFRMpA5DLkNRMVAlrkoRYOMQs1SBFCZy4saWZSNEApcgaJT5NM8uQYZygQEAcVUyCi9FysrkzN4HTYSoCwMMNdjEVeejgKIrsb95Ou1FpQ/ll7BQVB0NEBwIouHmQNLosh2QREHLaPT1bHCw/t+jT55hY1Jaav6/W3ri/tm3HHXC0cdY2GaDyI+BrcYYAcgCu4JBhUpfxK1l7oFOLOd45USCARtUJVR1Ig0WU+F2qeaLecrE9SQrjARzaJA0Rqk6rfRIThzJWSVJWXYs0ZhBq1oqOgD70B0y9rkd7Edj2qF1jDVTflIvVAAClwPmaDuZ1+xm6J2JJhAAjBAkMYIsCkAOKGLEI6jwcMbI9ma6AkKjXKLFTkAYmOMIEjJRw//ukZBsOxIoxzBtYM3JipBmzZYOWEvU7Lm3hDcl9lOdNhI4oGKmSRZcguBBXHwRfTfUpRWdJk7dlKW5NaWEjLAJyMTEEXbj95XsIElcIhE0540/DDCxSiYQgeicRHld/ZEvcf3NZCqXKO4MMLfy75+mnf+ja/VIXgCv+7Qn0EQAAGbB0hDOLDrfQuIiFA7iatdQpuMcVvR5cBoboPPGXzaapo7MCjJK/AvJ6MmIjJlUsPKEhhIjLJaQSCv2FhWQRQKNMOYY7DUwsMhhyX259LYvRuYCZQd3GjS2CZKlogTl4OGXA8oPMC2za1EiVBkONGA1BjGSwiGC05jBEgJCCBJUGAqEJQ8NGGCLZAyIiKudORgSmohClGnIDsKXrCxcWQ9CdoVOX9TQV0rtLVPRIRuL1QNCL8Lwhh2nHjzeP7IJ6ikckpsQeDwdOD1FmChIkJ3csa32KI/cczaRSU89dc/9RPVPe1XG0e/7TZhRQ7abNeEnlpGWPnHCwAFP+GcFskwDLZYJeqx0t32Zi9daddmISFlsDsutUw8IBICi5vEIQm5TGz0ThJCTCrOCJlBOdG6JmPsZ7vq0ud3OYtTRpmMLzO9KB1xAPDygAMMUPFsvKMosSLvoBJ9AAACSgJvTO//u0ZAOGZOZNSxt4M3JhI9m6Yek6E+0/LO2keomOECadlhogk0zhRNACDYU01gNXWIz4zklGlcw8BJRgiFzBABD0yBKr05jTlI4znDqlpxLItVA0OMbwLERVXYQBZMgLLypIoBi5aBbLVhWopbK5diIF5YMVUqM8f6Q5S+LQbKYGic/GnJe5AEAa6PTURbkpRIpi6yKucj/5+anZdTJ7N99w3/8d+2PM5v/bMz/Iln29x/2f1iPrp1dkAwAAAAbsF2DbRCkKAEtw4EEIRiFGgmXoZSWLih5PqWWTWQ10vkiKCgUCs65MAouJUDyM0K2RwYPh/kzUYr6xly8abo8OLONkwqIlma3+0UYSOqufEcLDGWySFMykg+c8TiKXA0h9NSXzHIYxUVM7nAxKMBBQENmGF4somEiZoA+DhYYFB4UAxUNHask+Bg9IVhhEKociIGQGt8wqDmFDxO4rPE1FBy/8vRMTKLtuQ4yTSY6GzDlmqdLuxZUy93SwVGx1pQTtHyiZJEjV6jaQiTWnz80IWRIIKLRRzMwnmyE/F4RogGqeV6VVC9weZ7EuWcR6IppaQIwbOKM1W4xNXIIzYKJOuZEqQoRcBkVVUTEDhoJYFdUWdht4y60Vf9ZcWAsWWkJkTQvPgKrA5OFxZOCusXGZUORGOGIGH1j6kaKHWONx7L5UANbRBdGjCa2sTmDPYy0tc0mW1sILslRAboIDsH4AC8P7H2MhYoOIzTVNQy0JNpTBAcHBQANJjLxsxg1MLACA//u0ZBEOxSAxyZN4TMJdQ3nTPYlkE6EfKE3gcZmDD6bNh7CweMNCjDg5BIZgSImGEFpEVGMgphqK3UEg4KwF2Fqi5g+82NB8gEEMKZBig2BFpEHQMclAk2jKzpmzNl0IbOCmoQAuLApgMxcprDdpNADrafxwyXTbBIANGRvFLmVTZIcnFZBc3v93uRnGcWM27VxndrQpT/cvN4w5jK+GmWnrX5ZjXQAC9+D8gklC4IGK4ji3F/L6cQkQSY1yiskFYSIS43D4vNxHw8PIl3LFF4rKI09LsWMGECErPvUTmDQcJBdzQGHHjohOiyaLG0JYcPskGzT0uCmBkGXSLhGla0WMSkaD1asx1mObvTRaoz4hNJHDPRcWYDKWY2oOMlCAaFDhQChEycvCxUj4ygoQVa4eKTqVvCIPCYgsBNJVEGsNYmcocRkiznUFCve09NoDLc+AWJo2SG0w99HvXzOQN2NvznblDyuw79Ndhukp5fEpbDu4fuY8v1AEWgRBIX0Fm+R4nPnVq3TTIvI9lyBlBa9M+g0bQkxo3W/porFQI2XAACuwWkOBNrFWLGXSZZsCZkliErJ4hJRSnqdyUaFcjkcVaLeUnQdspok90a4xOOFo8CSXz1dGhxpV1HXLsQZ2beBCxYIhp+WJJQS6wA8qfXmqGhl0BljaYCZ0n2EGLnICAABcsORZTbug+FTM2VCQNAoUCjFMkVIgMVoEjDiVA4raDGhY00MAayZ4JZFSQkerpUJZkxkFqqAAUZt2CIo7//ukZB+ORJ8xyxt5SvBgZjnHYYJeUvlHLG2YfEmRmKaNhg2xUGS+L4KaIQAklEZXKVzZXclLPE1Wyz7wq2zr5vVDIjYTWBNKJUVyGisEGJwZjWbIi1nfSmZD3WfMylD4UHCox5pWLpvADEkj0WCguPGhcmfsUp//1hgAAK34jQjKykOmwpNCCH8Q/eBDNmQeEEGI4jqoNQ3bLBykL1z4woXDwmpXk3rHdWsRrYCsvRPPWetjhQo6yqWdVLS/7sz0ft/HsMBI/Yu+2/P/s/uHmn2qw7fjl1f1TxW4G0rpwyGZRzljsMtGTLQp9xUGBoeHHaxw4nCBsRiC7kR08VMQALGIiRdRUc+jgGADNlUwMEIWIgoUp7JPpSIDXKdBf77obKLOhAzhM4fVncATLlRqfhmSsOjd5/MX/xeKRP8kcHE1RQXdGzbEQgR4MV5Lp2huwrIheNI1GN8HnC/hx8yyX2sWn5oxKqA1FSkL8cH5U4GVAAD24gNZcPDT4PZmuRS9KpShRWG3gjzN0xNJejAXiWlJoHzNNq0RyKPp+6Ux7RVfM41Sm7ZjfLsWs0Io9Q4FEt6Mcan9sL+ebfP28cEQzTHIu5GXy89bhmr7cbm+k1CC7c4ZuHUAGsOu8jfI00TW//u0ZAUORMZSypN4G/RqhSmjYYNsU6EnKG4keomHjuYdl7EoMAdDEXQxwEGQIwIrDgweBwEHGHiyC6xBIeLBUpkr4icWyIjMRa8pBNdixIIDESERulAyFCyG2SteLBVupbpHMNzf5wFbXVT1UnDtBOQTIW3e+BKKQxymp3Y+tT/cn/p92p61Wyu3lCgAoBjTd6UlgoTUWas2i3vz8y55l9K6ep7BQymeUMeCzgFNnheYuBwAFN8HCXiIGiu2Fo3JKr9ijRXLUzkiiRfIvgGQQAR1JBKHyAHTEkD7EOSgyKh4TRyKq0wfIBKP3B6JlTQvXWqdaLDpQmW9HGdYubMQMUC+P1ScNhVrcWImVecIbiyTe2dV+vX1/d7/7/8/TLQdeJSGxltsEJ1MAA8mHg0CSgLGLAWZHHZKFTAIXAhGMFAEwEAIXIwULTCoTTxUOLAHRziIhArqphNxBoYaspUwNVd3mNrsS8bgpaMgMt4rWtxt3KZEikxWgafL2ktDAYTGw2QFxQKCeUTSw4bJZEybePfaGRqKfYrNyMLzdlEooPbQphpPyzqs3UUizP368Zr6ZB2MbGOxPBoSwkIAAO2hpBEUB0wuYY4g9wJGCxqboIAR65JSslhK8h7OOy4sZyIw6iwtpXo5YRyKItKLL7JD1COzI7PTAqieGSR+bId7onnqTxUIsMTuGTqhaG0zC1EI0PEQHJzWpnlrTTq1qgAC7bj7HcawDPCwwAUMGBDI0Iwolb4QC5ESCoKW2GAueAoG//u0ZBGMJNpOSptpHqBdw4m3YYksExjXJk3lK9mGniaphIohYoNqEioTCUYFdlyVLQYDhQKAwSkjATlKqqAu83B0JQXyRqWItZh0sdNkLBIYbSPtBi0MvVy8BkEhIhXGeaTRQFJIkwyvI5dT1VsSs1B9v+3Gth4wUIpChszOFh9ncqWSVOU6fsz2iSnF4VtjdeLKKHAImr9o3tMHRCAAKf8PAmqBEqYj5VbQCA4ZB0DBYB5GJZgUBIIJUJ9lxwYk6NCIKTJlC8YMEaaJx6DREJw4FpJb6e7HtFaHuGOKIEq2MuXnwLDypCwExSlqFjHwRsiKo6FzUNDBqgAagw0gOv7QDaGkzhpZGYOUiRCARogBjJRsyQOFBMEqhBINVL1IWAYsw2w5wucBQCWAeBBpwYQOoAQAKgF5R6KWq7YYFwYDlSKj2L4b9hqlLRZxTZsa93/ijW2UuMDxChBEmmE0Qa5ASMIbK42PoYVdMFqbhBztQ3U5b8hU435XU9x1slNQk9XnRukTiNaAX9XIgtrEtpIOzADAC/8QoZMbAhf5QZShuc409IAuPB73Q7R8iFSbexqyYgHVERggVGUkZEiIT5p0kihpbV8UI2mdb9zWVESx0dHVcttXdTyovf0mTNORidt9oR4T8Uf854CsY6ujdpOT3PS1AACjgNLZTu/w50RM/7jm2owwsATGRQBhiUZ0QGMBCXa5AAoNSCysijAL8qmNcLtmCiGgIAVHkTxHNLYHmUnWUSSkZQWDMHQyL2qC//ukZCWORMlNyRt4QvBh5Tm6PSVuE90/Jm5hDcGYjyXNhgpYuwyV3WARl6qqwkIdm5hAYTHmg0FGsXEQIQkATIEUXgZaiZFFRpUSJ8OtD7tt66hBeLRGXqJWqcySz67d7umi+pXf1q+Y59fmEuvGRSVIhAAAACt/whgh4jgcIIhDkMEnURcoqBPyAQVEJxcZHTDchGGwaks2SEZdvSfU5kL0lIYhKkAaQsJxhWsz206lvMSktd7kDVqMe8oTWCZYRMMsbc7QkglKwGupcgliy9DXEo1ywHFzeFAcGEsySLDDgJMghNaxi0QGExmFReWAQAgMHFgLgEEh8BwEoDgGVD/wkJZQ5dAJ0EjFy1SRCVrHS6bwF2GtoiNlbAnGzxlTDM28clmiJqwzF3KZS7D+zczRUz9wDcjlnOzNAJqaOVjz48wfYtkKyWMp3WCImWNHFXCp1AziVx9XVjEtnmpY6Kq+55aIr/heumSdlpzhkn///9YABltCkWsAFB2aDoB2WcBwUklKhgCOqVz7r6dqFwwvuklzJVboMjBJJiQxMB2OCmxyiEclhMhGRTbYS62pRzq9gzpGjjiGBqRXCphjya0AZQuoBXkIAQAUnYMBoWujRoSSwT1bWZIACX7858PZ//u0ZAOMBElFzBtpHcBjRhmqYYhMU8DfIE5lK8F+jeaph5ipyYo/GMoRp4cOBI0bLtKogzcuKXOWSyxYzIaBu74Cwcs2hcVTh4WSRCA4fXNMs8lLlwdDIAkIKJqDpMyWeaMYTrNFEt66u9tNfT7SBsqKhKsozBSLqPG8QwnkZ+tuDNgwyhjUhOEXk5uGvKeiHxy+lZH7h3SyRUICUHEQAD5H7adhhQEAAABPf8S0oinGgNDIKCExGDpczbRHUKTI9NtuMQPKy0y4vPIuggOY2WPxKzgqc44zC9o6xT1ZNKp0setdvT1H+iS9rvD9UzDJizMRXvydJ1K16n2sdujkZvH2NvP+uET1qIAD2H3z+YvN5upymGh+NTYab4cljJQWFi8ShMwKLDEoROBJQIhWOYl9i5BiOkU6mIR06BOeRCw/Gy3qwMQRZQ0VsTwTUAoI0OjVTp2vImEojcgBdCgLvtMmVhIebQOyC4UPsiCZCcWH5LWlrVtuUg5PMWi29SlN9q//9GkrjWerhGkqTUhLAPSqMKJcLLWaOhdQJCUbAp1n//Z9XQt9IAlgAAu/8O2sxQguY8pERWGGOEV0nJcWMdoZI4jvWcpyYrCDgHAlMQIAQeSZIagRJAbqlBiWSp2dKoPTZmKpMt0ek7VaD9zfSqRO6/p0LFpyrmZf8hr8Nh7Lu/Td/00cAADsrOHNjYDs2zAC7oaYbGGBQ8FGEhpjwkDioKgYGIDAwoACQIEYbJAIILQYHppkgOkmhKbAw9hi//ukZByOZKpMyZtpHqBlI3l6YexWUvinIE3l58F/GWXNhgl5aTKHLQoaY5SxVZXtnZVHWttZib+vayNpFBSO/IZ2RyiSC5k686UbQIsdT3RQttXOOVXJ+xb4VC/v8KvGwzhFMRrdYPYqnCO3hNfL5f9oiMaOkrLnRhjhCJUFv/uBhAAAEzbBXSCIEXZODQIAS3qilVqaQgc8nos4tyhWDDOvCEUnKFyPD88SpxWvQGlhdMNWMrkLKZ+NWtz0b75D4Pb6v//v5Jub+rWBJHbNW/yHtiRL+Yn3rP3nJhOHgoV82Tn3Y4/p2EUDEE4yiN1pDVkA3wTAKAYelmIENJHwGdohzVuiDGlYTpFCiiqxupsmLXsLQQizYABUCIRSBVV6M6mJVAC4SakvAzB/qkW1dG+Z57qxzRMIpyTmEpFcvncpEIovqB4wZ1CftUGRhtD/iZvVsy7zGGBAaJ2QRLmbT7hEoyQeUhkOBEagJndwUDzXrZE4tCn/9v2dNSrXz7CSCIgEOIkIJ6iUqxmMww/8QcEIFR3KRcEQahsCqcciIrUFctCAQjusnrCmqBmsLHECKGiH8K+6oHWaiqymZ6sj/Z0VHd2++7kmF2IQOC7hrqLT/p/i+9+3iv9C6hHOAAM1//u0ZAGMJLVPyhuJHjBZA2mDYYY+FNULIm7kzcFvDCZdhhlhsO0CQ0IPTNaTBRFDlkYoAphYVGDQsYIEjXjDAiCodTuSkDBezEZA4sD0q0N1BhkDIJ0QUPoDQUia5Hdh0v6pZBrvwQhej3H5ZH10PRTAsCwYEQUFBGgVtJkPFUdOMpUuPrtO6Vwm7POkomsgt/CoPv4wrx9HBrZ4gdCIqURiVrw8y5vmha3KF3HsuWXkJFD5f/bXWAAbrgtkLyWAYqjapyn7JhzAyXQOB6KTxyMsLCCIKUvmhi+VDo8gEorOncrskiD5ARm4eMe00INBoIKEbCRTViIUYk9uB8sTvI2jmEt6EChBGsB4qI05qx1gAALjBwgFxlkX5rsVRgKAAXDcxbCExtAwSBkGDMSAiYMBcCQFDgvMDgYMGApOU82HE5AE2mGRXIqoHAOAgYL3hAaerrmW2FkBQZHMLBq7a1QvKgneeszBKBLdAGsCWrKApA1icsOG++pA0V9ePzNSuR0EFaCwegQQWZzEuTpbRgP2/j32MaWxm/+s3d5/x+rbrvut/8/NEwhtc5Aw0Ds4F93///+550Gl/4XiXIRHQZDFhxV5v8pewJXK5yMIgmowgEEXmLpEJz8F3y4nRoSkmWhIweZhlhY5ROw2nELkd/4p///9e2Ycz5P1mDH8YGrVhn/T77K2zr7cnySSA6Xu2Tr8AABkgNyE0BJs2SmDBu8NwnwFWYFLExWTkTDBwySLEi2RLx88lDtZCPTW1G2D//u0ZBaORR1EyRuZWvBbIwmTPYZmU5TfKG5lK8FcjSZphhloNhEEBhRmCOGcAIoUAVhA7KSqUAs2FEIkgOAw7tIykACWid76TCXyXzKX2g+eR9yqQe7wcWDcNQ/hoVDUobGxNLkjYvQJGyJY2ze8zpQ5Nsuu/qruXPqGduvdFOnvs9cxPMc3DefXtEKlWC4TKjhFKGlf///9kOAALf8MYBWCSEgEXLJbLgnS8HEIsjT4YWREOiCMxYUwkQYCoNLJbHVRInp5LFEyyGHcRnWZr9jnfx+B27/44wpHxT8N2+UpZ+tfczUE+S/tOlvsgf1Br5ce+iv2a2GxS8YtUZgxtHGFaBtWOEIw+RRocA4CmQQuIQMXjUyMBEZPT8DBQOEL5iphnAGA2ZgwiJcc1gRo5QNHooLCCF1CjUFsCBAzW1wPM2zW3qhD1yhnkLfSVw811XbWCPNEYtMkFJg6KT5jfFapVa8/pGICFlGYblX78+RyomVJ1FhHL59tUPCV49Z8mTLhZaQcWoWB1Ai54k0VX/994A4AAn+DQ4LIBFuVBlh4Cawn01eUrXhHdckCUlCalLx8pJ48Fp5/VR2whUoaGBBoovD6QRuU/hwCNLZSc39C0HvQAjgskg22LA+Te56HxKNJ6TimMdoYigAA3IDyIdMgJcxoMDoB3CwNAxjMSiUxwDzHRFMXjAKhIIUBl0KGFQY+oYoTgCMEz3m7go+BiAc2UgQSKYFz0b0aEhg4YADpkmUGmGjyX5CoqaSdsKS1//ukZCsOBTRISJuZQ3BaBdmaYSJsFXTnIG5lLcFik+Ydhgmwp0+GSPmt680tcs1LXFiLgQE6V2H5XhGbFMIITwaxBpRRR5IoSfkDExuSXdXpwiv818zfEd8StVF3PxUE8WvFbaxSm1BMFD6FLKgld///r9KAIAAABO/4Yu+C0Rr7hZNza5TM5ikXmG/pwCOH0xWkYAaBAbLDJ0PEkpa4mI09XJFpU12T3xz+jMShrrV+3+JMVpu1kYQ/pjDoAEQbaDFgBCfXEL0IiIc5MgElGwdbFhz1EmIgSaTKgcwRItmBwQFxKZVLBgw6GEhkNGcwyOAcTjEwIMhwRlJVlJZnyhDx93HMqjYIlxVMDLGMwFRDAOMowS8cxPtJ0MELkoHpjotJDq7SvjUQTUX61ZhC2EhG7SRW6PtvBMRxgmB3/k7qEjkCiiAcILOylGkVmyzCTG4rF253twun7c/Kr2ozZ+Y0hUWaakjSTwIjR5kULlHuFQudN////6lVCQAAL2wb53kdCUUTaq05959ei8n9cJYSOHgeHCYI7nBOYSFQ/SIyop93Gb1PY8bs9AlW1278MWMrts0mqu7n9MZRfbzZMQHr10teWegAuchQ95vPqtISaKYAAKyEyfEUzUGs51Qw//u0ZAaEBRszSRu5SvBToymTYSZoEZj9KO080sF5k+ZphI2p0aRkx2I0HICViKARYMQBJJQ0MRgtFhYCAQPecmIAuVsNstQgVXOO4SyLRgIExg1LR64DRpmjAQQaiqpbUQiKo6Vqon1VhQkKxRN+2SuK4sro4KfuWQ6FniSYZDIGRZCCLWSaIlnmmos13MkqGNSanGvW5mft3P66R8ESZ8GwTHC7iAMSoVKA+NcHFPtAKRQkBjTAE//9QADvuDYFZx0SOIYFY0QdhTl1nmybyPOyAA6PHA0JeBXXFIs0OoDRMxSQ/JJMjNJPu6zBzY409h0s8cBiJUYsCqPHlKQsFR72mSSpuL6PzKj3ka/tEAAW2tSELAcBfhAwOQiNwxMUNRFMMaEhiihEdIgjBgwUFg5ZlEcSSIKKNt1LXFzU/xukZLCryuHCDcZDOE9UYZpelYn2ND2NOv0PV5/1YkKjPRfGwa7pXNH7cuMG47s+6ig7jSTGJbu3SDNHfsXub3uryX3K2KiMkz8oXeBCaSziBGLFnblsFX/1qW+jAHAAAr9+AEggK3NVeu47EGHM2kzeZvOj694UIQqsRkE4okcdVhrCGVNrjQGXa3sbEilosy2+nllCrCCRLnwmdhSmZf1X2epbdfM/+/GpNPcJraVfP9fk3AOzfd76htUAKf/46AUy+4zjcwlwzbU1RwKjDKIjIABgGmeGEDAAFxp9l3AUEhKlGL8Kdsuk6/mSv8oZPNTVDAPAHNgDAcHKDQLk4EiY//ukZCMMZIM8yxtJNUJapBmKPYNOE8TfHm3gzcFSmOXpgw4glSNiqlWVDSBCztJodOkqg25VCygUYhab0TQs26HR6mtpynMroxX1C2Z/DFS8F1DuxXUWuDHnTPPx7QRD2g5suLBUA3//+//3/e+AEAAADP/gGiAlD8BnmiIWqwfY9YFMULwDwqikJ6QqvplhYmGtGVajNq/1BCLZt+od3ZVAaO+xNwpc/HCTggPHkoOtLPWsKzYRYokoaCgDMKaLSQYef50q3u+NAACjYNAQzaXs59FOe2DC84zErMDOjEyoyUFNUSDLQYeMiAmNAMDGSs1TDWmYCDYH8BqnNKmBZ0qCUSA+S4jQyz7lkB1tsqdNUjJSzLTX5WK0xauDZlqxuK8f9/pRQ3r8XuvvSZzlax4UQkiWReTo23uSmOKp9+fP8xzmeYh42a95hZkiPk4QbEJ8sIQ5ngeHhp4TDIoo4M//v/B/l8uBB/oGC0DBQwohK10RhbW2/8Rkynb9s7fqCqOmgC3oQMskAzCYxQaZTOgjg0vGEBdXRjQzVGLupVQitmcMr5YmS3NuuZsUYtxhhAT2nFFr7nrhgZUlABm+sEnkyA/MUqREkGchpngMEDiEswcGMnA1AgwLHBRSSWjS//ukZBIMBEg5ShtvM9BZRjl6YSJqEhzXJG3hicGFDuXo9hloksFJp1RC6jZKkI4QMjRxDcUUBWFjTK4MsWhEKB4f9I7AfRNy/xFY1wo0RsJooEoyck6gCQPegow9EgDZ9KPJ7zkdykWbc3Md0IP7y5eZP78s4xRp6Q2ExdRxrmkGFkQG4Vd/+ylDAAAAFfsJ5lBME3gZvNCV1Is5p2Rzkw9zPROEngoKQ+CKQHmli2NtLZkoI8jje2jbliXKhjmOVV0pojJ39mmSi7UXtsFMFmtJlouasa+yfOIeXQs3c9raZMAF3WQ4AvIA4zsdO8WzMoEx43AAaCiYRkwyEERTVoFGDRoHF5guJ3HMSKchmhYIj9F1ZwgabSKzI0DWxKSQkMHiSuJPOSF1nceuGRbcnki5d5a+pzE2r6Slh2JTzJ4uYTo0323Tl33H5yu7Btq/BR3tWRO12be4SCwLzQdHlSSqRBBSlahO7bILo+/nUjEN//UEgIgCc3+BdQ1AdSPBpAa5czaSybF8PMkAAgZOXIUMLbJ0p4f8SD+FEfKCxrWEA3WjQUcAhIJNsedgchvSwPgQDqnDZtzhKbCCAgwhSRInpe4WDIQIBQ4ou+PcQ3Noezi1KhAAEO6yH6FxjjyY//u0ZAWERHIySTt4MvBhhJlKYSaID+zzK008zwF6GOWc9ImwYhmlkZlIIVRAeFgKCDQiPAi1gQFglKwcDA4S+AKVQMuWiHLzAlQwv4whEMaUGHmXPbxW9ThlTiOzKKNsMIkMDtB9+cqaLyybl+mIuTuUjRc4P6QYFGnXC2tC4LNGObOZsPNv2YvuWE0goHgqZOEmmgkWFAyBygaCOn1dyF/7o9n/8vpAMAAAFzWCPAyxmYTMJQqibx1S7qgL0Rh7JK8kIZu3BsDJI0AQNCFzLwWJwVUHyghCgrFRxdhu4IwJfGNJ3TI9N2ntXks7Gvf08W9cncxk+8VeDYFYKXsFgXQRsm8eG1M1oAkASn/tPgxMSuEKAqLAgsAA5mAIFFGKNkgVAKmkYIADAC6WIqlshUhtmEdsANN1hgNJIK4NtvfnSXRkxAZU9EbncRdJAYUwMbKCgHp0bKB9WhBkEmhyksegwVDJJOebs1k0fj/K6T1e/+O0W2ZVWW7jYGDhgqIAi2jss//fa0eIAU99gUgOMDyB2JQUw3zFIcn0eW0lyjOsw22BYMCGaGBnsFSUwQHrBOdMU1DoYSRsH043PUqjgyh3lIqtR77UwdqNkqy2e6BzjgdoSEmDXFlN3pJHBfPPbHtCYutEpQAaQ5ixTLZZMnEYwCEjXpjM7B0yeDzBwRMMnsZHZiUYhw+DixAikeb551lGcaxkF0GK8YqRhFnuEZZLgoSCYJKUioQSK9h0SFA0xigJFIOplNyQDupJi9Cv//ukZCyMBSc3RhOZSvBWJDl3PYYsEODzJm2w1IGkmiT1tg153Lf17IEhhjTnbFBoLETTI+yhZeQokz2yqWZGHf9hCOfZXD1Cf9RlC/vq9y3ULEhdIOxUTbHA8RqZSG0br//LdvOmTjxS8cOBAMC4OIEACu/wUYBIcYNUkjG0QCoHAlGZ2PQHqmIkLD9wvNwKrTOMoiTrZi6BEEGHPCVXrm5mybH39/zcSJpJHx62LF71Q3NF3CoLxVtbjBoDleEGPzhp6inqABe+sPFCx0PEQKACoyRQMCHkfgYMGDExMFEAIW8MSAleg0DVnaA4jgrJn1eogtFUShxkDNVM5BJQEoP1AHREc4mjgJ4jpOhQPS3utdCj0oiiBzViJ+RJ2MRt/nHLkthW/Cnz+ZbEY3YlUtkMfE5j6+by1ioFjgI1ZYOD2GJYLUZdH/xs3//pDpAAAAAC2sA0DhwYTECcBicuHGr+LBoAUkXRVyP4NTALi8URCsIxVPGajtY7RqVi1CPbEpx9EfCC4cNMyWsnYF1xQkUbyz8z7w+0/JAy0LsXuqNSnnyM4f5YqRKsZy3oT6tbke+93/+tqgADG2jepJMqKAyqHTKFaNMPMxwXSEEBwvHhyYTFSI4YVzCxRMFEcVIQ//ukZBSERRMvxxuYY8BUBSlTYSN6D6zXKO09K4G9oqTdhg24schwAgoEgyYimIXCmy7BrUEmUNFaw+ZkkkhjYOQ6KawqAvuxuG5SkcwOZn4cQSMPyhI6MSoRCMksWjlSrOYqOtJLv64xK7O1fNtPIFtO/2rblHYnV1BmLEyhEaZMBNBIBmXOScNBdN4ZKDDtN/+lXY/G2HxmYcK1pQADPsAx5EZOoQ3YA0B/ou5T6NgfWechhLe00tPuPJCcAo1MaFR+BNE6x2oxcvRJapVbreUWpmJshyN8pzc4ie2SKNLB0IKGNvY+MfkguulB9QDUsoEAFP9YecgayGCvxuoJSOQcGQRdpPZVQhDsoSwNMEoqw6C2hokuBHMBzHQP0g59k4eH0TaDKc1T+jOMdZNliTS7KoA+mjY8cWWT6B9tVIyStm2LEzDfy/C5KihZXGG39I6zL7D5v8YelJLw8DgMt4fYVYGB4IMcnSzXuH//oGACd2oZ0IAAxxddJQApLPFQoqYtkms3qumgywWjd4+OgtfPGhuWQ8gRkeMsecmaVyPHi8eFdqxXeea+OPVj66CGlXKt6Hc1BhL5+uzjo3qmQs/SSd/hfen0o1m+5I6e3lARzMZKO4VrrSW////u99UA//vkZACABNouxp1zAABhBTlarCQAJoIXDjnqgAMcwuMbNzAAARsgzOfjBiKOzEoo6RkmemHB2RIYwSARQAg4TGGAUnGMg4eCJdQYAoGLJfVA8mhJEZAwJuqtYv4ZDvmWuSuLlgIAKctJocKQSsBja42ysggaMwA7TzWH+mZq3Ny+XYx3Khwu0E1yjyv2N9525hhv9dyy5hy7c7zlNlWti448LwdD51xqoYFVYjAA8Y02n/6P/6kXntp3QxxQk4AjAAS5/sH8R4FBtZBhGtP4z6HYGuRMQhcZlc08+SgrBsRpGkFuLUqU27JZmpGTxQhhkWUDLOVOjk26Yhko3+6pzhv/zffqUUqRDBMATpZ4ZcwJlQk+WYwsqnEr8se26onGAAMcUBswgBRDMwJxMMsPcwMCVDQoJcMYAG8wqAzDCoDbBQdRh7AaGHaB+YbgApQBmYYw8ZgsDHGBmLUYygMQGBxEBi4Jgb2RIGHcwB14gA65i2AkIgMfBoDjsNA1auANpJ0DFg/A0cPQMMK4Fg8BiwNAWNQGkB4BnhRgFIgDDI6AoBwFgQFkYGGw+DYQMaBQSgaJJAGM0wBJBAYwEYGIBWBhgOgEAIDBIJAMAw5AlMnyQIAJCUwMDBQAoDh04ZFEJiRAwGAw1ImiICxDtNDArmBQOMaE+W0zxZMBrkmVy5RN6CaTMamqTr2M1Tre7UFGCBte12f2qT/rdFI1dS007Mv9dFnOXvUhZklJOsi5USKxuWzYuk6RL///smmZF0pGaZJl8mRbf//+aqk0lSJkyNiAloQCCCAABAAwyyMPJDDZgMdQacmZApvZIBBEWICgnMBF0EhgoWCgULChhwuBhEx0ZIqBlGCcwAKgC1C18AkIQlEPBs0EAApYQgDFYfqM6J6BEUR2GAgIDDGYbMFwYguCgwMYRXBBYDQQBaoN7A2+J+DB5BAtCE+kVLpbJ4wIucEekSKRmePFwnDEh5fPbqdrKWZXahZbpam6/V//V63/9P7fe7ProLS//V/7Oqqmtjy1KNTD///nEdFJJA0OIv///1rTU9VI2MFqAD3TIg3AgiMWWECAY2U0TRhaCoBCoRMbGYAhkwWLyUZmAg8BAGIAyhQIRgVQYIKQUoRnqTASpqkjJoQ2yQzzyoDByXYOCMRSyJIAYodQaanQnkpelYtZgrYoovJ9GkYy2u7EseazFJfMx6xjO0+61+tQZXKbHmOF/G5PTvztrG6TCrEPiilv23dn/r///1j/Qwj2MMuWFAZAAEIAAAU/+ydEnMC0//uUZFKMBMIrRxdzIABXpTlt56QAEWyzJHWsAAFkkaTOsMAA1200j7MgkhBzoN2PBOWY0IxoHhXyjBCIEkcnQLI+VfFQ5ePVczd+6zqSVqLO7OvH79z/PHerKMlzg2BQsE9Pv6yZZU09vo//+z8+ADdrYdQAGjTO7zoKwuYMEfKo4rEmjKGQOmgNhYoIxyBNWIwYJYdWcmeDhKNoAQMVdLRH9C5kwW8SSpoaceo5jc2DM7XLEWGto16HqkSl0NWsK3KXXOVrcppddmsbXXalVuYxsVqtLWywlU9jS8y5h23gHISPCYiSORzQ6Grxehc+LP+3Voa5n8roWgAObUBqspaKDBqWO1kwyMxNurW4eqYxmahYgwH4qVjzKwGogllgsonknmTrBKty1a6vRMupr1p97L4Hq069K9NJas8Mx4SJqWsAuelmFlM9ZD7cL//////9dQACQBATVhRDSIJjlSRD4bUjGUZzwSvyY8zRcdTwrJj7FxDOJdjI8fTCceCw//vUZBYACfyFxRZ2wADAULjozVAAEFSzJn2sAAFrD6UrsPAAGZ0opBjYMhjaOhgcd4GAQBgBQAQNi6OwMBZngMDYswMRRrxCYDCcBwDBODUDGkFgDHGBADGYLQDJUEsDDUEcDDMIcDAkDYFATgWA2BiNFmBgLBGBhHCSCgKQMGYMgMBwIwMCwDgDgQgwB4eiG2gYDwOAYuwdgBAAACAmBg2AQBgABOBgZB2BguAqBgYAqAgAgX3IOIDjWIgmAuDEBQMYBQEw/YDAEAIKAKAwIgECYDQwiBgIAKIaGXXL5omeQUGBA0AOMYZAVuTwYJLxPF80JkitStmc9Om7LVNVJVrtW3/1UffQqZH+vUtNv6lLs2lq16lpuzualIyYzSN///+pSZ5RkyCJTNjD///ooLWtbpF42NUUIAAAAAIADMEQwqtMx/ERpzsnAc8MWNB5I3DASpERAQDRKMYQ6acwYkMBkwXBg4OBpUwHYVAaZaBZKFj4W3CysAYGAgQPIlMSkFjwbwGXxnAwMG3BqgNUBb6LSFk4YzLBWJsG5ABggMsEyFgwyYOgFahYiJMck+o3PA2Ph6AnIPgHAOYLlFklg2Ism71MhJwvmqTIGiaaSSS2+3/q////////U/+rr//6lrWqo1q///9noOtBJSKX///QskqueZjYAB/bQ5Rc41QdPneshAk1Y4w4gSZm6AAY4vZYwMDgkCvREdJRhajSij9MpZMYgExloFAVNkvHiaUmeyVmSuLrIIyo7DNaajk5LplyJdPyah7Sx3Ozdp9ava1qcsWd9mK3cv73t+mmOZVLEzvLCoBB7EGOcFb3V6DPwGVsXKHPu/X6AuAFAAAT3AkJJSr6TXW4yZrVAn+nqxSXKxPK68tnH6ekha2N44Icrs6c1awtj/0j43CzXFVffCLl1e02ct0ePSLSsoOQfAMQaQ840cHBN45CoIPTS47/////1c0qAHoCvscesfMkbXYAGAO3BCozJEIcF7QchOkDIBRpTwOhhSsxFU1AYqPM//u0ZBUORPxwxZNZE3BiQ6jnYexKE6nFEE2wWIGekSO1lhoIJJDphdM7HSBMCCG2on0lIXZFiC9CgwVAQTA0pxW4FQBBMutP9CwQhIPNZTaQieOKRatK7fY4/1WljN6mjWgjgQQWHupQQpAokMGGSZaOZS3vp6F35V6JvufburM7f/b/////9KJrVpH1Q8qPMqPcpwyx0LCqkEAABkQFIVCoBzy0uqI3dUBbRvBRClFSVA4XzGyFuNgny6ORRRFIH8kD+LuEsQEhMKMcEJyVTJ9UJSUqD9GsTTVezndCElCgiWKRTGGiKZtZh79LT1Bvv+/////1/f5xKGgCRDjwc6lvB3scuEgqBMsQggAMiDxJEMnGDHTpIBQERDgQBCMAMHFlNmDiMOMRDkOpfpdjDxoBEgtdL8lQFFQxCJAS5ij79qXPWkTJoCWFicEoRSHoZRIEJEIR+yXfjtV1fDVx2COFEsbsz+ZykRlZENs01kd0S2j2nT+tvJWz/8/r/enp//69uy6UWrFY7qlccOFcymIOaKIKOViAZwKKACo4wVKy3DrlaxovIAGYNEOltaECNqyBjrcGcQBUa0ps/zA5Kg8THZRQj41rTHgnDQ0lyTCTwVVUZCKC3R8vPzdxViFN1Ce/QgeGQCNJIHBeqe6yO3///9gu/iUmZQous2KFCRddEAAFI2yG6zbcwQeELQ5JsiZNiMFQE449DylyF3vuLhStfRyVYFOgExDqnYnDTBRc7JysiAsHYRlyM7r1yFZW//ukZB+EJAolxjtYYWBfI0jXZYZ0E6nDDk4wuImBDaMdh7DYJZ+X0smHrv7YJkpJVy1535oudtB3f50pywWcM9yVNSAWigCKiYceYYRHJUKUof8bT/9yRIMboApoGo8gp6zCSYNnwwAAuNINaaalwCwwkOC0k1bBU512Ev2j3ag2kTkWkHI+iCqHQxeUnhkJKqDyV/Uh/dhhE1I18RXKYcgqODzyJlR7rC9ZdoorCqSVwyt/b/r////TFbIpCQsMDIXtJm3gEIALZxmEzGfwyFU0alDIckTBAHMdAImZhhEArsCwUCB+YGE5cECgYtsgoKAoQgARBhHxPhW2nWMl2hSkIzIv2/svTna4tlqlAxVlDXpQ91QJR+AHLaU5KsaYzXLj73Nagt6/djTiXD/bz0bP970/X9f9Mr26yVUt6v9T/9v3rT//28dM7EM2rzDXD6yTuMEA9QQWPcQKJi5oCCAtMAiJEKbJglyTMc8BDCqCgAbCUp+jdiB8I5ILkqojIPn1IfOmJKqU6JBKMmi0/HW+5i56CGd/+yA+Mh2thtgtQdCgoGmNEkXT5raS2LUlFFiEI////uqPCqFOseZLF3Cz3AJEAACiRIOJKDAwszUrAg2a0XAJ9aIYaErAAwGL//ukZA6BBDZsRVNmFiJXxGkKMeYKD7G9FE2kVMmeDuMZrDCgeDAFADzJ8OEx55GsIhJGuo7bDmRP6mK5bEHCh99Yo9TF7r17pNx2tjFAQDUHRK4QYUQIAYFU0cXAFmqgSix6Oa1labl1b/qepVdV3pn6af19Mi2f//f///v2N9GNXnY2Z2RmdloJRilsEEIAAhTWutKHoi4DmEKBsCwIQI2QQthJGUt6ZGKS0AFJkmyYBJNpifXeaeF62QWEEAxWfvamIvu5F+b1y5JII76L8bEak1Oijdn+N29fqZ/1W9XHLYc6VKAsQgQgUhGgnB4QIOzPgExIrHk1HwCgwsMoKgINQyAQMpe5JWAwC0lYdrsNxtejLnalizXtRJnBwjUFQVA/QqFjipUsWXmmrKaYzpUlY29hISzqyPUszptt1/f62blszW/+7f/RKf//////2nTPqhSme9UOZ0K1mJYKDhCxpwIA/1DsPYKGQZAO2SJQpmaDmoSUqkslG0UUKUtmXrxgQKQHLSE8aGTVYkpjSBHFLSGyIJKEolPHJyyQBgstS99MVuxSeEtHvcW6jzPUPt1qiU+yKGG89///+T1qYwYSKgNpEGgeQPF6EABKAGIJYs+nKphiQiYWJg0JUPMD//u0ZAqEJCtxQ7NsFTBu7giZPYJuT7HDEUywVMGgOKIhgxZYC2JXjBAZiaqwEAU8gcDNnLzNJYA6zc3lj8O2FYWDN7TFgLHnSUnXLU7JvS0LDqRq0Na7Gufq7SWLfVll+/pRPSj2t0/7a63tkqumu9F0d///3//7SU2TSM6o5XmYhkBsiEDgyBzHKQjBwIGGHFlcYEAwAAWKgnAcQOUGMEGPIsg8hwkoK8710HOaAFX4HnTdUIziJYJTCtIqMoqpvQVMDKlM8YlY9ZMm2aPXMWvo9e2T2//6//0XonNzU+yPUzM9bv+v/p/////Tu+ikQqt1OaiHNMpaMxCHgyAmHQMg5AAoBxIBADciSJlmnjSF1B51gjfIBHqWBWw4SaVM6Lcn2Yay1wGhMsdFlDuvg/jJ3wiMiwE1nILt5GsjhbXuJGb2ggQzxcWmLUhvRx/bdX++xDs+qfd//+u/btXq1KvQ9KdP9f/+38zUS9yvPFmVWYlINVncQZRASGBkOKFiGAQkRDpJKKuERI7JnqR4arST1Cr51WbPW0lpr3wNKZ2RvB44mnSOl7Zhdz69FUdJpEzUNLINFfe7/////9vLQxV2un9f7Pot//////+laH6q9NUVyTM7IKGYrChqqcSE2Ehcw0cHzBY+AgBAAHCQEoUwbIePgECEQCYm3YdFL9BIKOCIA3NWIAhlF0eEkHeeFLrGdiixXTfSkvyqKRCnoIvP6nJnGU0s1Ty+W3M6v7xu293M72s8s63//8j/Q6/j//ukZCuJBD5wwrNBN1JcTiiZPMKIEGHFCi0VOcGiuGHM9Il54OrgysPzRJjd6EKj3rr//9ZyIc1IzMAgGOsNlBs3AQ+k0A8BuBEUBcBfPSsAgUDnbJniEbBAc1IAegAxDVAzG5KzExDPM1AX8NjfLLYIdGySBpcL/+4cnlPmWgVeYhTaM+j9P////+nrpu6M3t/9v/+//////01q92Yl1Q6CNNhCIRmBMGKdBFIkIUIIOPwQKPJGQERmHEIIUUg4bAqwSAFVFA1ZzDZqdYy8zT5yHJDGssZmUPrJ6WxDNrVNLJ+WZ0lrC0KBgMCMzFKYeUhUOyo7b7/9/+qTORk10dT78rnKr7Gul5dby6Zfv//+miPSzM9VYX6HK8KmWdZ7+cW3JKzVWmZFUkjcDyaRIJCCyFpCEEgBWmkPWQshhkszkhz9TGkDbLDZFIziibEdukl4KlidtckY2t//m2IShMuflu////+X3vRTbv2q6M25CIh9t6O2f66f/////vZXdyKt3lRARg4+xyHODKguDijEA1AxLnFIgMQADzUArQgAHgpFGQSgqRCFvm6Oc4bvt2d59qSWcnaCCpHDNLH6XOvYqQ9PXKaPUcVtUuMqlVexWof3nTUu+9/+fy/5/+i5//ukZCGJ08pxQrMhTuBhDihSMCbODY3FCEeFOYG8OODIsSb4jO675Pm82MImA5MxmVglsvQHvn//+y2YpAJNcQUiCGHHXAxFObUMWmkae0sghhmaJ3XC2kLSCZABQFwJDiIo6oA5K04gvnSHAU8brvffLfvW+mQW2XV7X2xhejNEMT/+X89f7+R+ZZr8lIBBQmleY5bmcc/f/79f98enpEZoYwiJbeEytI2iUmiQNlvgYgtSECITJtLILdXQuhDgbTKpnNSLJO8IYc/Q1GRmrEqkhvu8vTfzdkleVgT5k1bP1tHvD90X/+5ZfeXvq1w2fmQ8dpBrI3DyPwMJ56svz///2d/LlU6r1CaDylEtaJVi05wWjFZfWC+8sbPsnHRRC4FLLPawmQiw1A+kHHp0gkbmzF3KtXtV0P33F/V7/Tmd0qut//r//XRm9WrdFY1bzGuRVO+ju1XNoqxmZSFRxGxlVknpejun6//5/1LqEfXfckPWjcmWTs1YBYsTmkbkkaMmgdVFBUUaRiJERLEwfCh+j44ES1IAAEk5mSAAHHZ0lXGVFdOgfPa2hdadXLuvXrrYYHq9NafatL1mtUQ7Is1GpV+S/6o87ul2zVJWamynee7pdVKYEdXs7v3JYiMl//uEZCSI86ZxwtGCTnB0TkgRFGz2DZXHBUKNnsAAACRAAAgEFst6Kmlbdv/l/2mc52VnKdyldSE6YdcHLwbQQR2XxEicPXRMTXETrn1R1LWAKMAcOiiooiIh0VUxUNUrUSlS/myp6df//6/TJ+xZ5FnkVbinMtqECvDKHimwWqDcty3K+BF2JUSGCIz+Rcobsn9npm2/a/z/6wh+7rNIbomqHlkb53DcuO2MIWDizhfKpLutKRsRRwSXHQ9LxgJg9GqZ3hnLrIAAiIqAw8qKWWxdcrbaIv6WX63//tv31/+XYfnGI+HDyLpSl2whRy9NdSY6iVqf2RmMt0UqxORH6qv//PncmZm00fyu17023riZzWlblminSGUhkhqlB0dpoSdZYjVnELr7jrwlMrAqJPVMQU1FMy45OS4zVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sURA+P8AAARAAAEAgAAAhwAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","crackle-sm-1.mp3":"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","crackle1.mp3":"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","lift1.mp3":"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","lift2.mp3":"//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAASAAAfrAAbGxsbGzAwMDAwMD4+Pj4+TExMTExMXV1dXV1ra2tra2t8fHx8fIqKioqKipiYmJiYpqampqamtLS0tLS0wsLCwsLQ0NDQ0NDe3t7e3urq6urq6vT09PT0+/v7+/v7//////8AAABQTEFNRTMuOTlyBLkAAAAAAAAAADUgJALfTQAB4AAAH6z0ZrrUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//vQZAAAAjoAUe0EAAgu4Am/oIABGcz9Pfm9AAG7G+p/HvRAAIBdc1v213AIAgNB8HAQOROCAIBiJAQdg+/KHOFwfB/1BgHwfB8H8QAgGH8oCAIAg7/EAPg/gQEHYPg+D4PmhACAIAgD4PvQ0REWYdt9bGAAfB94gBMHw/EAPh+CAJh+IHFAxgmficHwgCAIBj/UCYPg/+XB95kCIFYkseSjqXz9PztgDABpYWACVYcSjjrNI4ZnMIEk1TIAwxUZPBSQSEAaRMECTbz0yE6MYjD0H42ogW2IiKRAYo0wE2CcihuEEGwcVHR5zVZOBNSLWAiTJJSmymgv1H9BQaPmEKGeEOJZfpo7wRd+VJqHsIMybNCXQyGRQkIbTKSWpBKXNbSDW3ZpL13goAYAAEAC9bW4YtQ9O3pPKWsTGFI+7vzzV32VIpYooBhDS5RnvWf45dYJLJujlmFTDAFDIZ9l8ARSvNxf/7imsAUECaN2OKJGP12R6vYAIBKMWZh9jej0fwHDQngA2fp/1jlKF02QtbFwcRvRRhrrV+24fwu/w/+s3fFSq2k7Lag29Ke+1bPaUnjhfePjHve9Pi1NvIkDE/nZ9wNb3/vzRqf6p6Wn2oTGQ9J3f//6VQAAAQagNBMhISAgClZOAADALCO3Ksx/RzYwFMor4BCwxIVDDALM1AQHDoxUR06jGYuBItMIjISEhEZgMMzvAQLlya6NyJgAscpgYAhAnajSqnSJkIJwahH9ZLHhQjNk7qdYZnz6sNZwX2Xmp3EWkwl+4I7Ket89LMYk8653cjbZHDikPw1YZw70dgTkDNKgmIckVeMPhB0w7cOx9tYEppYweJyzFVdkEca9A87Bd2VT1FbmZbvGrtgdN8ipP3/LY8C0gAAABbgpCwkoOmQRn/gAAL5ejYWgDV212c9IdqLRctMSpURldzOtEnZWsrZV3VNHR2nZkVms96z6VXtft67ZD1umtvxJ3ATOzAAL0YAAAAnBluImQCqZiBZksJmTC+YHGQsWhIOBweZkFgVERoEp2KLNmpmHq1CyVpBIJRxViibGyQhiQO87VIej1VoeklY4P1AYibU5ci5aqoVCrW5LH+2oYqICaNrSpf/7sGS1gAYRP9L+cwAASKeq38eIAlPI+0W9x4Ag+gJoa7AABFrXpXDiIUeUbauXTjFwrnrZFgTZbXFWuocVuamKDNHj3VKUk3Nmk25c53n//4+oj16MvZ8s9EqOFHKmRR4nAAuQAAAPgUk2R7ncYdAMmn7InSPD5mtI+kpEyG0qF4owSBmosqYDbDttsKYXbUb7LNZd//KJQqbMtHCp6cFVAADqAAAAAnBxWCDlQDZjaWDvCyRwacaUDQwQzgwIOHkJDX0UliurED3Mk9C7EnVr5CVKwwEOenmJOhBzK9tVhBjRE3OF8RhLGUPdGkJZnDB2D/LwPknw9RTqxLJ5YHpc4aqIcTVQDCL0uGVeaoLj0aqWOfbhTakWqOKWZHrCctdtysSBuqOPWbx6atTV///akj6JgNt2+svNgFQfEKgwx5kACQQAAB+BjPXElaCXLJePsHNuUzX5pJrZknMNHT2plstOUz2ee3T+03+6k//+Kyh0Dg61VWbPva1Kb3kXsAJawABXVNg/gyew2B8z9Y3J05w8CGziAXsZlqqDKEjxAJYedZA4imAmAxNVyBCXFy665BO3QlBYuKVhViAIXyqoQwaGA5H5MMVS4ycJA5jsjL5EbSnExDsdFdQUREGTqdmI+Po7n39hkbY1plZpVerLTz3Hh80wjjjb+9JtMzM1ajgxKth+EuWe+35/1rtnn3xfo7IAAGNyAEAC8DlH8JKXAeSmDI6iHiMVNi7y0OMcWbjq3l2WHL6tTuvz921T/48AmVf6VOiithE9KIUABO2qEAAr8CEHNDIxxpNjize1AVDwchgIkBYWImUrsAksUYan//uQZOiCBQg+0Ot6eGhAh8oqPCVPEjD7Ra1hhSjiAmi096QMswx5oMdh1p965Jaghvsc5PHIo3WBZ2mlTAIkYnWksh5ZyrVpwCxOTWpt1hNmtRm5gVLylW43aLDhVShOtvQ7Jj0nWJRIpZJApmuY97v9e2vefOtmI2Zd0Mz3jLGPtv72frQAACTWBRJXwbkIMISQWGAsM8bAJZs7+YUAjk89Amf2Sp2/T/ZPffZ9f/pOWpn+n9lMgYifue5ikJ2PxRNZADVkkAJSn4SgGUsyWWN5PgE5AACKgB6QscvEGCeALja270CRVkcEMnl8UbhF4vJ4tFRAPbyElWTTwoTWVBhgwJllUV2hJUlUPURblR1E0LLHBUHlUWePhGmlWIfIuy9IKbqXLAieaJZY6BDFlqe3v/70vNik6BUoSg9ujtKg9FygSOEpwQAIR+DWcgMEK1As8N1qsXOP5d4vX7T7hdl9cXi9Mz/fLy4j5e+EDbf833mkcv/kDYh2AQwVRFhRbl9LXVKWkyoAAwxyJElv8KHGKjecSNZhUzHTEBGQeKsY//uQZNEAhDc/0Wt4Sfo8x8otPCJPEGD9Ra3hJaEHH2g88I58aKZ0CSEJaSMPN8xEuSj4mC1xoVBNsBbtME7WEjyyFgXIzTGIrTmRgCMKsOXp0DhV3xqd03S09KwYXpYeYmhyMokA+oS4nN6st2OVKEmoQcrPNpjd9//+15xrWa5e2xt/17bPS53vhBF+W+IAAACAlCooh74YqHB0l4gZCw9FmMYP+VLfLLBABg+Slqrb/9tF9Hon/1//Mp2s7UdbqsBCAwNSjQqRDMYyqlQ4wpRg5NEiAo5Cyr12xU9aqIgASR6U1NJNy/gw70M8hV6e5aFyLQTDFwYC6RA0YEQ0aV4gwLDrTV9QYuSJWBysFjsc2hXwMFdX+LqnUZ5x8gphrSAAzfaziihiG3sqnCJA0ScLzML8KYiJPIUrHL8TlvM9MBWfojxMnND6+f/4dk6d33frK6/30k/XrEnasKfNTUAABtKIzRyWz8CYgkIGQS1UhQIdAI4T3+un2CIQe2pRO/PlulZRAXYwOOHrmnjaJATp/B8LAzHXB1LkKe9bRVq7//ugZMsABCE+0OuZSPpQp8oPYSIfEBUPQ+0w0OkPB+i8wQxE0MqPVQC9vE0So5fgYmYzcNzkbJWyKChATEnjAqwOXQkoVjxL6NkqK/a5Eq1KdNhkVefggHG5mnl+TIMdCRshFNqyJaYUmFRKMhpCiiHkaEuyio5jMmJlPEkzqCTUcJSWZFPi85Y5J4sFzEJXjV//mWzNzx73jViVjAE178f54waLgE60STH9WPQOj4M0Bqs8z2Uj3RnyF9ta1npZrbuR5fVTsiSqtil7krf644RyCwo4a6DGQWERsUA4OOEo0Ue87HAB7XZy5qLgp/d9gJm2plSSs34EQxzRJ8AY4LNl+DEGVYYAr4KXJ+Ogpgr5mLSUftPi8dWIuW19yGZRNCpHIFSaQ8sqNEhDXPI5thcvbbRBEqqwnCDC5mEZjjb2J6aZTuPGHOLeBdTWC0ODFTUSoBhGAdgC9T5vPufp24RAbZMux/P93zK3v0ABWMlspz/4JwPvul5+/2muztctWRYC+rJ/luW89xAtgEyVKZH5jjA3NSFUMoUMlbBEQojAhyDinSjINWVvjCv1TZ4vZdbev/faLf/4jK0AEoqTNUaTu/9X+bsoFAJpEKSBEMjRwEKLgAUYSGXIgsoehikMQsLKUYjUciSWSxaanzq1haP8J6nYijjKw7kIjHCdZFrKIkGpIOjqsDy5//uQZPEAA+k+0GspNFhLRunqMCJvD3zTQ6ykc2k6HGg0wI39ZZNjeubBEHAjDycseCSR5bIZiijbKPpNC4IqJA0JCKVkDZtRJ7khYBnFh8QSrJEsIxlyAoKAD+3d1gAFEVJrVamv/FBAdR2QiwvONhcE8swJAeF43sTYf7MCIfUtjTCEe7QifPjFPBQW6dx1ZoLrWFReNxeWnFxSO1qaosqUoDJUoBAATh3ZlVp6//AqvmRSKwgMQWcacDpmQGKYupJJXCyWYt6zqAaRoGA5n+rEShM0LV2tVob1NHX31sPaOUPc51Ml40jXPHqK82PXZmvFdCVpLnzO8Z1lRL9XI/x8SZoEoPSjNvDREknFatniTL9hOMc6Wwg7Ph1Wvpt1l2DP3gs9/7e6tgGADhAIiADksBCwKqGEDU2h0gR1ncA1LPa94z7e5tXy+4EEj9NMOL+fMjLe4aYbHEiVyy9fcxl9kQ4zR660ivrVp6HhiolDShKlUWki7EhoyDIItDAw6dJChiwitwSaeS/////+9RAAiIIjOFWfagWgPVAARG9U//ugZOYABEc00PssM3hI4fovMChzEJDlQey9LemRGSV1gw14d0gGsAWCrHdBhi0C3AQUuRnPy7o9KNdnJDCWLLnu+KpkMBjs+f367dYFxGiBtJTIQns0wDkQqIEGk8XKLYzDNmxWZVVnOWL3NtudoqqZq4/014f5KVNr+K4gv1+yEHGoNz3usA5Xz7wuz+s82gAAHlgQWBknuoMw9HsG4NyeH6NMS/XsLkgYZSrnp8EH9+/8SVXiHCJBdjnY/23bnn/9NRaiTIJuvrcbs7/v/pLpdOC/X+S3s1U73fH1hFPN6VABOJZiM0pN9sEej4YgYAMW2CwYwwEWGISC9CBosJLdLGa00IOIuzKd5cT6VLu6HKhb+YJuheq2M3uMHTyOozRRhRE2F0NZdsEZ9Aq8D9LC3q1b9WLT2BjmZWFAi5NpF6QtRJPLtRT8dPTfZR1/aH1tjtyrz7ult8vcbCpX+QJePewR6Dd4nlWHDiFIAAU6oJEETfbRACRvAVtE3MBwKHkZQExwdvNSz+sRhcPee+9lrGCY+cHRcqIQqlNtAjHtaYkis+hlhJpmooqblVupeNUAU3l3VDaVvtjMbRMhXBrUGhTNDh60JamIjpBnTLhGBSKToUVZMXmZbHGILHs3X5ZGzRBGrCgGADAoFG10K8BUOl+wsTNuklvVDwEIz4gJCkdT2TLMPKHL//uQZPuAA/I5T3svStpRRWnfMCNTUWUHPe08zekPg2d89JgcGp55eB4GJMnrmxGKTdJQ8iOMeyHSJe3/OedPefZNysNhx6XgfaH0vglUz/+xqbQAwfHN5NJyfVgdhIklAaXBZsiYLKnHGNJ82q9hXfrTIo/eZruyUITKFJZ3Pz6z/fKXIuRk9q7LLkX4ZWnxWIIQiqpZyGvXsT6AAgmGZEWqX/WAyE8S0GRGDzIzUQ5wABMndDiwyBRFS/L+HkqjOHSaKgLcdSYlhp1cuFX0huEGEaNx8/l+932FGoZbSFVS1fKL0wvUrXUV2Xd6/5i/uXQtfnvQ2XNWbfgn485q/UmaXv8NOq7WPMbUHAscHHRVh8HibwtkJD72tSlIAAKtqaLGl/ZAQZVqFoU6FnDvVrUHoGuYJjbGZiJxvaCeRAShBf/OX/vJYRKOpVpuDKLhWIJEp+7HxG0GxOx1aWR6jN8oGmhKQEFbNSoAEIZUNWre31gEMxqhA7CyDgREMHNNshQIhQFEXUYB0DBbzK+F0xmcjT8VUBJz5hGUTkcYtpcl//uQZOqABDZGzntJHOhIxunPPCObECThOe09i2EyFub88I28HhoqMTgZIWbFiTV4u14iJhKWJ61JHGZRue/p7KotIXZ2kJSTGRV9OpEWW2503u82x7+fd2Vvtn0mnjqcNuTHpHK+YX/t/2+I+bYACObIqy5f/rYFSUT9ZMdLjDkkBu2X+5uinDVTjL5x9dvh8zyVxVTrrJT3z7B+tMmINE5U2AwKOLhhhgvCB+UCzAi/uJrclZEUMqHNBUey5QV/07LFmmDVgQHUw8Mvm/JVztkCIjFNMoFSwFXCwYCbHvQYKtJXiV6myYsbaTQ1nSZLR0d05H//jGQ8DkV2ylMKRUtlYWDRTEud2mOSPkmy9fy/rvPS0Mx+xburcRouE06QsFMpJsvWVeZeeXvG1uXgPhvck1fJr//FQAAV5UzNq/asBFDhiqRCmdx1izE3pdQML1Nu7qX0t+vrc5GPogaHxU4g5EO5nVKtP0TzFpImU5amfzZi+5amGCJUaG1bcE6qAjOUZ2Vo9/qwDU0GmzJZNJE0E0TwOMlMEOBQNFVX6hyc//uQZNoBBAc9zfsvSmpYRUnPJeMjDkTnOeyw0WkdG+Z88o280bYA60glL+Oi/6/qkvdMDat1twLSxG/atJTQWtRN7KFj9bJl5s0RHHjBf6mi7WGWtW8vLrraZft7SbJZENmgkxCnsiRPmnMnr8JvtzjQ5Z6uxFqqmqAAJa3GVXpP7AhesgkbMLZ4FiEABQgXSSG+Yr4zmIzTJy39AyzlDU19Ff/27toiomrEKFHknIaxoKDACYeNWPZtn3FHomaP///ronnVgRHMRKs+t/9gAFobAa5RhBggUyhBrtiYQwXpAqF5TtW11litZihWCBEwECghog/bfujHIQfaXlxg4RnjdXnmVjjPTtTtcPjb6Ee5WtJjuNyFztISTevhyrhE6zWvZp4luj0EdxD0R0e33/fYZf/5TgAALNMwq3X8FWyVpZGxTckNwWg2lNCPvsMq5HqN3nZJFVz+aEZz89YXUs6hZIdeGyLDPnM9Cyf+9Mj1pExjPDT2SJFzSNUAI5mXRluv2jAR/OBg1TlDhJASPByrdQoYAAGfsHZkMBPUYg8z//uQZM8AE7Q7TPssNNhMpWmvLeJFDgjJNeywz6kTHea8kI4M0P1p1GRrxwRWMXbXrKhGI8ZUuLdAgR9q1UMixHhuV95Y04GlCgyzQJ9Ro+40AxbOxkIig3c1mKIIwQCYqosmDKJGXNNGoFFJKGTFb0qs////6gACWXeHa//6tAgC4ZTbg/zuTCad26YhBV1ucnv4d5es+ErfLGyZ+1CgjoqXpH0vYoBn2Rh8WMBKEXBY4QB8MKQWmkkT0U3XSW3zv///7RITmZlnbW/6IAL6gIURzCFAMGbAFBZCQk5siQJoGsGbssdqDMQtLgvMfVnByetXQ9Ko7DlBdxZEmPGnrDwDMBrBs9NZfQjQUjRoSJI7BFScmkdwzUj46JVaeXX3WfskOfe2t5f92qWpQGSJ3XtGyLbM8ACDRDxDV/2sAApoOlTNy6mikWJ6Tl9LCMIU9k6l2UzC17coCIk2zUzDPMSyvUfi2Ah4BpCqFC4CWAlgF62kDk+OIM//////1gcXaYpnj2f6MELtRwoY6gLMAoBVKBggACpqwsSCJC2S+rSz//uQZNEAA7gwTHsvG3hOBImfJQN7DjTjL+ywz2EhEKW8kKJUIllJoohKpJJiXBLH+JUuRJTY/U2zOdWtbShaPTKe29d4oCLsMfOP+9dw5FGTzmNo/fjVh4AOPQDpsi4mOYNPgYaPUjKlPGEv///u/RUUgbGbMi+2xkACJYUFNGUinhqmvYQ2m2PEohh1br5je9KgSwfXQdbGpy3oTaq2XBtIVCVYfEkPDyguHkzpay0gp7s/c8Cf/0Wu9/a3/23KtsR/R20HAIWiHhmfX+1AAw0kRuzMAk4iYM1IChEu0MSwFL6ppPa10VAtrwAICaVhGVsF4+LR4ljbdq9C06uQsb6kA9BYVvMarIS1IgBujYWRspeWMo6HcZNnXBBHFz46lATtBcJlZ9+5F5P/q/9Kf/9n///ScSyu8Q8/3/QACMQgMawtAKOLNX42fEnGBlnXC9KO2z1YzqiT9/Yd3U903D0UIxwGw+f9s90FbOxd8L//tQE5h5lnfS+xAAKCBaTEmUj51aQFwAsRPMZ1a0+0rGmIclvwp5An8RBQYC8yTLRz//uQZNAAA4ErzHtMM2hVI1k/ZMkvDdS3K+0wbeDyDqY9gYi9cPGj3G/epXUizHJHoWfBnWhrZ4OgDPLySZbD0j5MIR2XQhVKoLFhMDgnQJ6zziJbPt/s/////ZtYtMz139v1nkQAL7gKxnZRhC+RBIwuiVRU36VyLes/LfIe50z1+fRIJm1MpWOwmnkwIDWPi6A8mOGG5ZDamdX/////7kus//40AR4Z4l10vjIILlACImRsYlsIeC0FtlbTEAvLCW/zlDL4ZfJkTAXAkA08lHDBNPzmHoIbILbGUH3UK7lyWM4oe8WIoqTQd7Ecg1JcqRo8GJjhxGgVMhHRaYFzNJz6P5jojv//fqIvXO//tF7QZkZXB4jffMADkNB43icyMHmKaV/C35uzrmf0rasFpOAd1SRG0Ijo8OA40kaE4PXdLrP//////////+2tAEl5mXiN/5AAEPzYwiBGwYNWMxrCBGdggG14HHLWuWjEDhKBbixOqilGmBM3TKDE2J5uRvGmVTzC0pigLloGe2YqKzHx6VWzNUkwsg0pNAo0SLYM//uQZNYAA0kqSvsMQ9hGpNlNYWMRDXihJ+wkcWDxCmV9gQysLf9H//////2vFVf7e3iyuroCw7BfvIAgjoYxjW3YCzmIlffZwpiAVRzhqCwTFlmgVrcKH1IDjHk03a1w+RJ3f///9Fdv///V//6QV5mXiHjX+MAAcCRPGzAIBqKhPSyAvRRMDiKiZai+46XsAxxmjowDJO8UxCwNI5uQbuPUPJ0nFZi02BVMlQveGyhozbcFC97mpBMCuJAhHviRpjWz////////Yln+yn4rHk8O7Kzw/u4OjUWEsnOQUFmGMSpIZQZlm38yoqtZhSioqM///////////+3//SoTeHmId4/+kAAUAIeAl5XEJUXZCFgwodRliYSVjJYDbxw4swKQyJLZWxQQEr0LIAiutG7YQkMEN2elARkTJQuzIgFLprJZniNhobd8wWsLKDcHAfUSGnPs6f//////vbf/02PsACRmZ4eP+AAALA2Usp28CUjvDtiExhZDDA6hriyiL///////////////FKaBSIV4d3jb2IAAqMGPA3QKmZnh//uAZOiAExUhSnsMSzg74TlPYSITDCyFJ+xlJyC2AqV8wQyEsnrXWFCPw15mb+suX0AYlESyR881jpkAWoXkCo7tbWNoavW0TNm4Kw2mgqp7TLRY/cFjqp7t7P/////+v9KLyTGfcqb16ArWPwB9wAwAWBhRAcY2oHUfqAigrzIsLib///8zI0M///////+z6/jlVSZodnZla70AABMIx4OEwxpDAmMDhhVRtCtZpu4468Pymhjilfe3cs8RxPnDWnDNTRxO0sTPgWDorZ2Vpr7N/////+//1/9P/////////9eqa/ukbYm1WdbNBkUPChYTRlCXCAHwAAQYKIe4SZgGm0t/uYnt///////9X////NXGv/sZjliYiXdwf/gAAEEPRzHknGAR4EgKdOhYsoUAYabrZmSolxsFQ2JXho0xGRBX///////////ZV3v/69UzgB4AHgGRhErt+9bf/eDgAAAAAEEQKMZRMWH/+3Bk9gADICbJ+wkz2CyCGU8YIxsLEHEl7CTM4KeBJTRhAAQIw/EToaqQAAAAAAABwAAVAyAt//////93o8AAAlAHH///////////+j7HzVVMQU1FMy45OS4zVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tQZPcAMvBoyPsGE9gmADlPCCABBzwlKew9JGAwAaf4MIwEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7IGToB+CkBNFzGEgIFEBJjyRAAQB4AU3AAAAoOoBjTAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=","lift3.mp3":"//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAARAAAdiQAdHR0dHTQ0NDQ0NENDQ0NDQ1JSUlJSUmFhYWFhYXBwcHBwcIKCgoKCgpGRkZGRkaCgoKCgs7Ozs7OzwsLCwsLC0dHR0dHR3t7e3t7e6enp6enp8vLy8vLy+vr6+vr6//////8AAABQTEFNRTMuOTlyBLkAAAAAAAAAADUgJAMITQAB4AAAHYnX9w/dAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//vQZAAAAmAA0W0EAAojwAltoAABFrjHPfnMkgGqlyh/HvJAbck1d12+2/A/AADAPX/wwAU+OAO/8w8//+AACP/+h4AI8AAw8PH///6Mf/7ADMAADDw8fOAAAAAAYeHh4eAAAAAIw8Pf4AAAAAqHjwNtJXa3o5wBlDihACEoD+CAJh/WCDvrB85ygIBjid/iA5/wfAAJAR1AAhaQkl+0ToEIAADhIYhB5mEpiQaMWPQ6RUDDwWQBCoeFjOcQNhmERhUCmGwWAgMYEGBKXDMQmDB2ul/ICMUVH8Hk3VTExSmjSRE+QLhA7IsYo9c40OJObLgMQ4EDsOi2qeAXFYm+EC0yWhiJCwANBV3DsSYBAzgt0b1ba16J/FV6cFCJ0UTzwB9uth3uOqS5l9ytBydcba+zR9+ib3Xw5TRo/V/T/8If9osQqEf/ijayAAIAUwIHlpNPRvbKAAAIEfAZmcd4GfOMsg60I1TZY4semPFeUjrWBKKdTRL4RIy1Sz3vreHO9EQ4nQYsaMnVirP7/9xYlbARKueJFNxT4XHzfecP3T6XwnCfVLXh8LBACf/////8k8xFBioAAAUyYFl2hQLQyuqf0DAAylsjOK/MFhMWk5vm5GAQIZEYJlEIGGjCyQwaFiQTmVRIKj1aohAhgALkwEBIAWBERVeZjzKwRhUgsjV2AAK2GxrQZ009A8HHQoCBQhuL3sKVjpm0gpNYRCjDW0dXBdctOly87pujiuxrkojbEQCGARiKPKrGwpS0QBYSz7CalLKs69MwRYBhCWEVVJL7VXF2qaj/cqlNm+3XLF3+40mFrn0scAAoJUkv//WAAAAFQEeUsQFClI9vQAAAB3JgokqBBlN5UqbeMPcCfIacxe0URWxGA24LGtpXKd1oqUplbUlIm5MH1UUup6mnX9M9qSp1rutTvosTKJdemklMDzk6QAFu5KACVvgZ3+neO5piuSFzAgUIl6gCDCIDTTMDBU2WtpeM1cGUvGkiXra23wUSwLpwYnNny1wIUNSuMLd8Hwqnj6eO+QZM07MtwE8qu/k1LejxSTPWuuv9wpqVx92pqXXur1f7YgMDN6wd3veFN/XFtOON2+NYv7bxufRx6f/7sGTHAAXRN1F+c0AAVSYqT8fAABFk/0G9t4AhJpnod6AgBQcTBlyaUBJti4SWgeAAFe5TAWv+AaQuIhxmpKi1qDGRmfKi6syIqJbejMjZgEnlb6vv17t03b+r2bufkdmGPv0sMn/Nh99LmOttOS++2fzaDM7YYn9UAAIodVRSAW7+DRrUiYGImHEAGKAh1KAMEiBhIChqHCSH7qqEtga4pe9TdG/jL9LF2RTOKHI0JqO3vY0KY9UtubK6Vkr+mnT1D1A5T01OdKaizxcPezRYwYJ2Nk/an0kO7jEj1w1sNJnidcTKzuIr2WaDphBwOHJZSpr/5fmDZey+IRy5CISaU/qMOUMi7ZeMeOABDzuxAKP/A3r3h3japzg+/mRmpGDlixPT1/Sb9/oVqP///J7eZ6AjfVKmN79zHWUnr+Tpr5zDiPzDWgD+TAAkKwyKMBDEwS2CA4eOAYFjBxG0QGKJkz0GmgAoxMttmqtWXrF1x1Yi4Vsmapo1SMUNocPMptUMkSABmVWA9AAJAsugbQxbh+hGm1ZIjWxlNFnl2JyIiHKRND5x/zalJPkOX1FlZVKFuup5oVjbl40IcmjDWAtFKNg+90tJqUG0AAHptYUmr8ChW0wyxSkVcY0mEwwwKy4JmBNoZufrRrWrq33P6IukC04tapBsuuUIERyzSBdo0YFpCRsqAAN31iBTm+CDxwTZuXZtXKphQYLaYyGgQCAACl2AA0IE+Lspes1RBbFFKFmmAHjIAoocXVydG0Kt4iEM6/TOFkQ4k0eKBNaM3omyRFSqtwX8EKTMaYn871DTY2VavyuXj04qsOucZwlC4wjU//uQZPwBBIxG0HtvHHo+ZnodPGIvUADfQc1hI6jtg2g09IwEmlLeFio0DISTjRAWeFQoii/xwAAAZKkLES5/hAAAAAwocjdky4mVcMcWEeaoTMzetf1/7fmr3X+huZOqK1ER8WhzBJNugneNvJu2x1xp9e1b/bX6/L/2AARO7LKwFy/4MlJajkzPjMYjSNBTI9ABEUgShpD0rSwE1VrOfwXrdICZ5YTm0QDClfUenmSspR1jCHL/sqFWLlEs8y0um00g1mRaqzoJX5XKtoY3Wl2ZIrjCMtrqP+psyggVnOfIo14jkIOBbxt/T9mPq3Oxw/+QeSAAADTDusSWv+C4hRIiiT925xFrRCERTxoCMyIuZT9f8v8vcjM6UOjIkFyssEx4dakokNsWMNPcLnhwoXZNnoZGXjGVqK8KVQAEKXw3eNW/7AUEKYAPEfTw1AoYDj0PBYJmT8hcFfiOzBkxYIjU0ubOzFQ+DkdI7Fiu2vAuJRaTL7LjIsqoarpYLN/esTyo1HkDaRM9DGHWg9sLdAllSaaEySBUlq/spxKANSZu//uQZPSAA/M60GtYSOhEhpoPGCJFTzjbQey9JykaE6g8kI28RBiJW5lXmuXnb/t23vU5+ngojlM713Rksjff2xxcAEWdb5Ny/UIhNYnn5iea3dOdc/kMaCADRhIl4Ii9dUr98V4Mk9aG7Wwuw8zkOTg0tNBSpgWHVges6Vt2YlBqeebOvzo/diswAEqPNnS1u77VlmzkhCrQFnK0GGIJhCMWhX+GAiEFCNYWvTpfNLmWvQn5NCUNoSGKc5M0Kin2lNVoREMshYJGyZAvJdhD0NSQ8Xp4EJIUqRhZILJ8eDiEHHNeRRAqqDPfqMsJDhHHKsdG0ARc8skwgKIDk+IgTGNheLOOf/+gABDRcKVqff2gHAIkpe3bQ3z6dXS8yVLPRlDjohqpl0yaapd0OZEEXRgmYa7L+366UdRgoJshmOkxuRs/C7Dnz8ilyWpnGOUEggI7kc52LQA2ZnlJa23/agc2YpGcwKsIWFWojuFUg4Q8qFlUY8WDYgydmzy3XVkuw2IEyqxIkaUVyT20JlgQ0098qmunBCRFxA5yiezxpbBI//uQZPEABBZCz/ssNFpIKJntLCN/D7z5PeykcWE8Ied8wo389UPRIUpPZ6FEiXbP4w5CouotvjC4IFcZQWRFkRueo1IrBXyovBVDvhnyDIH/7u8fjMZv28wAFVFlJW6Xf7AaRqxylFjBJYUcRUYnqzf5UUEUVj8vn5vSyvw80Kal9aw4qxjMrlrK0ThKFwyJKUwwlbKxoXhbC30n7djkzJBWnXt+9iWAEVSZU4ZyXe2BcI7EiqIEh4MeJDADHFSaFkC8LBG6FxV2skhD1RBzFvYTArhcvOZDKJWVWMBQjdDGJkqzE0mQeU31kWIx9sFxlyH0zUZIll8hcU2ENo2EUS7ErcqhyKG37ij18LI4RdwXLLXPS6fEobbU/7c+qznTu6AAZvLC76zbBmDzNFNnAhcPusClk2XCRMLq+d3NG5SOkjZTyq6R8i65kOxZpnHtwnUZ8AYEZ6+p8FLyI9b8cDWycu72BHghoBFVE1ZoiEl9d/9qBRQVlNQZoaDoqOEAFAyWRZhSaLC9VM2urha416YaU8/URIPisFA0XZI4Silo//uQZOOAE/ZBzvsJHHpOxxnvJCM9Tz0VOeykcekjnSe8MI39hIUL8VJWmmHlSKCxlUtbCqGRFqiofRCcjirgqkiVMQjjSKG+lEyBNEyzGb6hdnSdDtMMKM5Jcn0mIaGk2srMdxHZl10l4WujN5AH6AUNGhzZpN9tYBJz+zLl3QWcVJzmp2I0Ussgq/1zdwVm6HSuDcIWvctTPTmG9Omr5qRvStSGcgjqCzGcdgrPmx6E5UM068YTxQ3/zz3pv1GxI2Zqg5jbX/WgVgACGUydo0pn5qKrCmwJPIgsdf1TKBmcwVG7Tw84PjhCSh+fwmBa1tvnjI/djpRoyRrqQPaaFWrK6n71ezU5Ngvnz23c+Wp1tjqfY/WNdP35/PtcXTfSERtQ++6RSnbEOQpCSH/2UzcnY+TU6bexTEgsSUAFTOrmH12/1gUOW0z0ejq4UlsWB0/9KiCu/Dt/+/CyPpG7HtM+u42R2M9DL7vJHve0+mdmPwsOOAxhgs0gwbInZAe8ERhPDlumIulCIlZ4piiP//5GByhj6ayE1k/gmRA8SGYH//ugZNmABA5FzvspHHpPx0nPGCNrT5lLOewwcekxmec8Jg1UoAggIcF9mvIClNGUPxpTSc5FJVYh1s1qik1ZZ0mhnUA09dGmOn2kbbSDpNiKiFpEkwyucZLsM4+KbEubWv145TUFUrat+t4ozOB5V3JVblJwUbjv5cHnmvICNACWCxz2MEQs8+wyAFJr79b7Y2ZGLU/UXO2qrioCYnlCVhdrCmwZS2fk6TlCHHWEg1JZlcCJpxjfmzObXZ/n3GzGOBogUDZuGiAKCM4cQDsBhsVPPDwbFptYVCqFXmoNjM8BT39Yx3jFARsz3KxH1/0jEWOIsEKoRHBocAlQsBQbWWUBgMFhKJL9KvoGZKbM9VRcmrVdq/SNBi8OODWp4jutKmHDJGMNHVgHizzKQNCU+YS7dOpmGQcCxVkQrGiEmJm2lXeJeu5VzOPmnbhK9dWy8N6rHDunSjENDGRV3+p452+L1+YyqAAaNUTFbT72QNGddnvnM/jM8y9bLwMEe+dd6189qF4k/EHrPUgSkSE8ubRhScnOJAISIY6PqfDT/qBLc/ve2qe7X661vDjNX9bxy/OnmgAnSJkljS+yNAyMcxEkqCw4ULBiUGYkot8CA3+RkSqL+U6ijB7SpcFU5PhT7HojjI8eZXlZCq6jas9etN+9S8jXnSdbXH0zzfwvWOH47DDimNzMqZBT//uQZP8AA+9ETXsJHVhdRamNIGaJD9DDM+0k1qk5lua8wI6leEaGzJk2NM5R4Y9RqWZCYSJPpG8zIkKFSsI80BYA1wAkuvV/8116f//YAARRDtKy32MkBoPWdXJrbW2S3rfONsgUWVPCCx/jdzezXFNZ3i++vB9bJ7TKBWiELPlGGnk7GCFUK6MpUs+xCsI280g6NXUHSFCgIDA0iha+u2cx0VprIrHft/0jWK//9YAatdSbtd9tEgYD6YZEoSVizdJG8OfDwOKP2DIgg6faZadCmsRpb7JXvsYXbDohLOYMfk04SIYm3RBE7ARFEaeTIaddws25jQq1bLSuazLN77BYFGqJ0VkybWalTu52O6x4gLjwdGP5J9UXJbCNBiKRV7EO/6v//9QABk8QrLb9a0QB4bXrTsd0dWPUgNomiCHLwwqKGZJIs3ChBYUIMTh5DgFjyVDkJLHM8FUccaHzQREMXFnMUku4i8wQxeH1MaQoIYG+NZ//6u79tQIkh4dnXa+Vkgc+C/LsNYgMwLiJRK9LuDzS4g0WmVIXFWGbRzqr//uQZOmAA/9Hy/tMHFhhRxlfMMOLDxjXL+1gw+FKFWW8sI2sJZJWQYFwcMLNKh+SAagRLDUzx1yFrIkUOZKBrgSJRAmtHkOVON9Mk1Rf/7/XPyD5LhNtzbKypa3O6Re23bNQNgz1ViqzbKMkcpuNlUsQn/vSmsW1f0DgDLf77v/rEBYamY8ihfe6+fE+b7CzUGrgjgVWZgNwoiKUMJ0Fa11rK2CfC0Rk1lt3q6zY1aoLIznPhvVxTpxjFvqdff////0UAQpLS5w/80iIAh+gfmMkRIgBA73AkKUIQ4iDkgOAKGIQITAqCZo/MxGmR58hiU015nsYr1JU2CkpFzK0bXGCojTnccV2S1a2httCwUy9ba4CMOfklVHsVi2CI+EhBoLGHRKOAIwFEOHmdY94y8Vc5DRbR+z9jeinTe9na76nY4AAUVmhn3lcIABXg8HKVnu/JI8nq4ySmoVUHsIZLdDK21kqRFCs4paR0n7DIi0dis3F+ex51kK2lGetGju4WALoNDJOM6SCqTumhK3pVijniVL+zI2U+xrX09/80wwq//ugZNGAA+Q5yvsJNChIp1l9GCMND+TFKe0kdOF3mCT81I08A1d5qJmf/7ogDEMDaMYS3QIQj+aCKaKZWC4I9ZLVZLbmKeqtfF5LEn1c5zLsV5nP5IKK2GJbi9QAjb10OGKakhx5QI7JVsmoJNVZ3lvD97unIspHx81brNOKKSSYDIRc8NBdpAE3bKmX2N/////WAEcKzy8ffWogJhMS/1wkm2bUVixDLmI5DDkO75BCuUKQ2g6EHNqTNH2kNpWUq3J4YHDZw6ASgkHnAdEXWBCdr2aL98TaKm/T//9XyQsaREysvfvqkQIGAc2Iqlfiyidw8+0YOSUwT7BUI9zzGkPdNELeVR11K9WD6MlGSsrcyvIvhsJzi5qlURpg8pEWGPMkRoJInhHHtAylKUkSmweebwn0xN15gJtsRfmbEqmREHS+wyKElIQpH93/6pECAFRViIlvsRACyPe1Tuh3WpFAyBQEomcZZHUt7VUZk/It2qmao7ZOby95vsdIzM3QhMz1RN8zl7OTMOcTKMGrPAZiEkn1NIrVivt+///utos//6oERYeoZ2/+1RAROOQjwQWqURFRDXVUUMw5TPQcJAEncXsV61lrFhhjfVwyJUZAAiDE1hxWLFwh6XcgJ1RIyjxGUjBJLcRW7djIaDTzKyWhOJVIftGNaVS+f4kDdDyZ6hel6zsWNf+j//uQZPMAA3cxS/sPM0hMRMlfGSNxDfzBK+y9CyFPGGU8Uw3093/9mqtf6AIyh4eIX/e0IAbd66vgVFaWMZsQpwwW351NzeP5GvI5Fk/5zizmHiVG2pSAi5UWDxQdb/8dX5BwtEIb2/8t+tjIABO5vEkVBdYeBYeZowBLIk3yWHUFHh0sX/baSt7OtLZvvR0OUgeo33mSoI4NT8wbHtZFiuJrlzlobPrm3eLMUVJhSGwhhVUDZ2N6KQSPeChApPOIAG8nGCVhS1de96dS/ei9NZ37qFRovKOY5AtXai3pRlKpHLd97v/IgAA8EujxHqQjgzx8oaLQzyaLxiSR0KKVuDCSODXZR6uBA0iBbnpqxWRKrE4MgUgtiZKcFBv/+5n//7a7NotWz/4RsuoJZoiXdXn3kQAJOQhgOHIxwFCtMYTGgEgUeWmF1kRmfo9N3bx0mkJUkwcCTOIRoJgk2qlNNplVdbF5kSO9m5VnFxSuktr2ZGpz3rOjdnIjoY4VLQzJLaZFtQytFQrLHgWHmFN7urNK/9P+52xYtII0M+7s6xRY//uQZPIAA3AwSvsJNEg55DlvGKMVD3SjJaywcSEoD6U08IxEjl2zk2+rIABy6i9H2MmRiOwaRx+guyGxbaHdyiGEBuCz2RDLaDakwKUhNYI1bRTDW0s7ud1f06v7v+n+/JL9noOesFdndYR333jIIBky7J3YiYAZEIg9yC7BmxNtDaUkbgx/YfgquxhzqqbZEIgaWJm0YfiTE8SJMTzcOrNIN3GpYuYpFE6z5c0pF2WxEHwMeRgS5cWKKi9SavXZ+79qtbFf/X0bF/91V+oPPi9+7/2IACEmFqMe4Rkd5IzC/s5PgAJxZooX33cjNlhCS0KC3neQy2ZCCrLFURXNEU9SCzJz//////2/T6fxlQRmiYg1j/+QAALOUsZSSCHIp+BCogxBrKM4EIPIRZDjydnzBFstekOAPonLjI+Xw0x1W0BoTnWIPTgs38XXaW9DtPF18ybkgiJyzG7njmAMYkyb/39n/2////dO7hg/7Fdar9gjluE+33gIAA7qSSntfnLNYampujCnA0JhRTGoVLKB8Srrfkf/72a/9/////+0//uAZPmAA60xSfspHFhC5Ok9ICNPDPCLJ+wk0OEBlCU0EI0sUWz/1EzO0O6m33sYABhyAEseYEIQMKGpRkIxgoetLEVmWnAkWPo1JCHEMKTLByMm7dYtHRni46X3Qst+QJ9u5F3XW1bR6u7wxM0BlMFAm9YlrbHnvp/6////7/usvPkfX/ZJVABws3H1/WGTnXi/KhT+n+CUuwg0XxiMpeV15SCjVP//////////9VfJf/7nqkZod4Z3nf8MAARxRSELFKhQ4cZ9mCnLkSoyiU/vF8JVP3gIQ/BItGUJ7/80YbWyzRrty6yfl1m5rSoU/36WpZ///////1f//1mPAAcfDiAEAkGSASiplE4if7aQyZ/5X///9DNf////91X/6/SjvEzDQziI4osdq8olKCQ4bsgNVEIAM4XuwZLZEMYaGOGPua7tucznylZHZ0Z3mHCwMhZf//////////8bjv1XozsDhAO43ADBgjj/+3Bk7YAzHyDJ+w9KyDICeU0YIhkMOIcl7LBNoKoPZRAwjpSWCEWrXm1KLfA1As+x///////////+z+z/r+iZeHV1d3G+ABQQcBsRskg7qEqBt3nIEf7IcTVzYDTsMBfu/8iZOpnuKf0Xf////2e3/q//9vpt96++hepO54AAAAAAAABrgiJmHVldw4AAJIYSYihxpQbQMhigOnNuqX5VhoqW0Ar/////////////6k9H1WfzEzQAAaAAAOBkxKd9P//////////9rfrotrYAAA4AAAAVQBIiQvREiyxxzf////5rf/T//////////7/+XsanRXQwpZilrLrL69FQ1+6tKVkFKQAAAEAEDjgAAE//81/zz/z7//5Hoyf/9v/sb/vfzf315v6///6L/82xpSIZUmyhllKi//tgZOaDEkUgynsMMdgkgVlNBAM3CAB3KcwwpyCXgaU8IQwEmKy1T3ZyGR4ZjKCPJa+tlmpMQU1FMy45OS4zqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tQZO2BIeUaSfsjElgKoApOAAABReQpJ+fhAKBegGa8EAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7MGT8j/HNecdpQBY4Qq5YzwQC4UAAAf4AAAAgAAA/wAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg=="};var ng={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},Za=(n,t,e)=>Math.max(t,Math.min(e,n)),sg="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function rg(n,t){return new Promise((e,i)=>{let s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}var Ur=class{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Dr[this.currentTrackIdx]||Dr[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){let t=globalThis.navigator;if(!t)return!1;let e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){try{let t=globalThis.navigator?.audioSession;t&&t.type!=="playback"&&(t.type="playback")}catch{}}_primeIOSAudio(t){if(!globalThis.navigator?.audioSession&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){let i=new globalThis.Audio(sg);i.playsInline=!0,i.setAttribute?.("playsinline",""),i.setAttribute?.("webkit-playsinline",""),this._iosHtmlAudio=i}let e=this._iosHtmlAudio.play?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{let e=t.createBuffer(1,1,22050),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}}ensureAudio(){if(!this.ctx){let t=this._getAudioContextCtor();if(!t)return null;this._configureAudioSession();let e=new t;this.ctx=e,e.addEventListener?.("statechange",()=>{this.enabled&&this.readyToPlay&&e.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=e.createGain(),this.masterGain.gain.value=.52,this.masterGain.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);let i=typeof e.createDynamicsCompressor=="function"?(()=>{let l=e.createDynamicsCompressor();return l.threshold.value=-10,l.knee.value=16,l.ratio.value=4,l.attack.value=.003,l.release.value=.18,l.connect(this.masterGain),l})():this.masterGain;this.sfxGain=e.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(i);let s=e.sampleRate||44100,r=Math.max(1,Math.floor(s*.2)),o=e.createBuffer(1,r,s),a=o.getChannelData(0);for(let l=0;l<r;l++)a[l]=Math.random()*2-1;this.noiseBuffer=o}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;let t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);let e=[];for(let[i,s]of Object.entries(ng))for(let r of s)e.push(Promise.resolve(Uint8Array.from(atob(Zc[r]),o=>o.charCodeAt(0)).buffer).then(o=>o&&this.ctx?rg(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){let a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!l?.length)return!1;let c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));let u=a.createGain();if(u.gain.value=i,h.connect(u),e&&typeof a.createStereoPanner=="function"){let d=a.createStereoPanner();d.pan.value=Za(e,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){let e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.48,e+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;let e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.9,e+.8)},t*1e3)}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){let a=this.ctx;if(!a||!t||!r)return[];let l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o&&typeof a.createStereoPanner=="function"){let A=a.createStereoPanner();A.pan.value=Za(o,-.85,.85),c.connect(A),A.connect(r)}else c.connect(r);let h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+e+.02);let u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);let d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+e+.02),[h,u]}playWarmPad(t,e=1.9,i=.045){let s=this.ctx;if(!s||!this.musicGain||!t?.length)return;let r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);let a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(let l of t){let c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){let i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;let s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;let o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);let a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;let t=this.currentTrack,e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;let i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){let s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();let i=globalThis.performance?.now?.()??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;let s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();let i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){let o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",l={pan:Za(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;let e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){let i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);let r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;let t=globalThis.performance?.now?.()??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;let e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}markSceneReady(){if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(this.ctx?.state==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;let e=this._isIOS();if(e&&!t&&!this.ctx)return!1;this._configureAudioSession();let i=this.ensureAudio();if(e&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&i?.state==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){return this.currentTrackIdx=(this.currentTrackIdx+1)%Dr.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&this.ctx?.state==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),this.ctx?.state==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&this.ctx?.state==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}};function Jc(n,t,e){let i=n.getContext("2d");if(!i)return;let s=1225,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=Math.PI*2,a=[],l=[],c=[];for(let p=0;p<2700;p++){let f=Math.sqrt(r()),I=p<590,M=I?f*o*4.6+r()*.22:r()*o,g=f*(I?.252:.232*Math.sqrt(r())),b=I?"#ffe2a4":r()<.084?"#ff9474":["#87dfb5","#c2fff0","#79af91","#ffd382"][p%4];a.push({h:f,p:M,r:g,c:b,a:.25+.73*r(),s:6e-4+r()**4*.0035})}for(let p=0;p<200;p++)l.push([r(),r(),.4+r()**4*1.8,r()*o]);let h=performance.now(),u=0,d,A=0;function m(p){let f=n.clientWidth,I=n.clientHeight,M=Math.min(devicePixelRatio||1,2);(n.width!==Math.round(f*M)||n.height!==Math.round(I*M))&&(n.width=Math.round(f*M),n.height=Math.round(I*M)),i.setTransform(M,0,0,M,0,0),i.clearRect(0,0,f,I);let g=t?5:(p-h)/1e3,b=Math.min(f*1.38,I*.54),w=f*(document.body.dataset.view==="letter"&&f/I>1.1?.3:.5),T=I*.51-b*.48;function B(S,x,R,k,_){i.globalAlpha=Math.max(0,Math.min(1,_)),i.fillStyle=k,i.beginPath(),i.arc(S,x,R,0,o),i.fill()}for(let[S,x,R,k]of l)B(f*S,(x+g*.01)%1*I,R,"#ffe1bc",.42+Math.cos(g+k)*.35);for(let S of a){if(1-S.h>g*.57)continue;let x=S.p+g*.21+u,R=Math.cos(x),k=w+Math.sin(x)*S.r*b,_=T+b*(S.h+.12*S.r*R),q=S.s*b*(1+R*.12),W=S.a*(.77+R*.22);q>1.15&&B(k,_,q*3.5,S.c,W*.095),B(k,_,q,S.c,W)}if(g>1.6){let S=i.createRadialGradient(w,T,0,w,T,b*.105);S.addColorStop(0,"#fff5bbee"),S.addColorStop(1,"#ff990000"),B(w,T,b*.105,S,1),i.fillStyle="#ffebae",i.beginPath();for(let x=0;x<10;x++){let R=(x%2?.018:.046)*b;i.lineTo(w+Math.sin(x*o/10)*R,T-Math.cos(x*o/10)*R)}i.fill()}for(let S=c.length-1;S>=0;S--){let x=c[S],R=(p-x.t)/1e3;if(R>1.2){c.splice(S,1);continue}B(x.x+R*x.dx,x.y+R*x.dy+50*R*R,1.6,"#ffe7b6",1-R/1.2)}i.globalAlpha=1,t||(A=requestAnimationFrame(m))}function y(){cancelAnimationFrame(A),m(performance.now())}n.addEventListener("pointerdown",p=>{d=p.clientX,n.setPointerCapture(p.pointerId)}),n.addEventListener("pointermove",p=>{d!=null&&(u+=(p.clientX-d)*.009,d=p.clientX,t&&y())}),n.addEventListener("pointercancel",()=>d=null),n.addEventListener("pointerup",p=>{if(d=null,e(),!t)for(let f=0;f<40;f++){let I=r()*o,M=40+r()*88;c.push({x:p.clientX,y:p.clientY,t:performance.now(),dx:M*Math.sin(I),dy:M*Math.cos(I)-30})}}),window.addEventListener("resize",y),t&&new MutationObserver(y).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),y()}var _t=n=>document.getElementById(n),Zn=document.body,Vr=matchMedia("(prefers-reduced-motion: reduce)").matches,ii=new Ur;ii.currentTrackIdx=1;var Wn,ki,Kc,Xc=!1,an=!1,Ka,ja,og=qn.classicEmerald,Xa=()=>{let n=ii.isPlaying;_t("music").setAttribute("aria-pressed",String(n)),_t("music").title=n?"\u5173\u95ED\u97F3\u4E50":"\u64AD\u653E\u97F3\u4E50",_t("music").setAttribute("aria-label",_t("music").title)};ii.setOnChange(Xa);function _r(){ii.enabled&&ii.unlock().catch(()=>{})}_t("music").onclick=()=>ii.toggle().then(Xa).catch(Xa);document.addEventListener("visibilitychange",()=>{ii.ctx&&ii.setPageHidden(document.hidden).catch(()=>{})});var jc=new Br(_t("finale"),()=>og,(n,t)=>ii.playFireworkEvent(n,t));function Fr(){Xc=!0,ki&&(Zn.classList.add("ready"),Zn.dataset.view==="tree"&&(_t("open").hidden=!ki.paragraphs,_t("show").hidden=!!ki.paragraphs&&!an))}function Ja(){_t("fallback").hidden&&(_t("scene").hidden=!0,_t("fallback").hidden=!1,Jc(_t("fallback"),Vr,()=>{_r(),ii.playSpark()}),clearTimeout(Ka),Ka=setTimeout(Fr,Vr?30:1250))}function ag(){if(Vr||!window.WebGL2RenderingContext)return Ja();try{Wn=new br(_t("scene"),{onIntroReveal:Fr,onError:Ja,onSpark:()=>ii.playSpark(),onCanvasTap:_r}),Ka=setTimeout(Fr,3900)}catch{Ja()}}function lg(n){if(ki=n,_t("greeting").textContent=n.greeting,n.paragraphs){_t("to").textContent=n.to,_t("sender").textContent=n.sender;let t=.52;for(let e of n.paragraphs){let i=document.createElement("p");for(let s of e){let r=document.createElement("span");r.textContent=s,r.className="line",r.style.setProperty("--delay",t+"s"),t+=Math.max(1.05,Array.from(s).length*.115),i.append(r)}_t("verses").append(i),t+=.47}document.querySelector(".sign").style.setProperty("--delay",t+"s"),Kc=t*1e3+980}else _t("fireLabel").textContent="\u770B\u70DF\u82B1";Xc&&Fr()}function $a(n){clearTimeout(ja),Zn.dataset.view=n,_t("back").hidden=n==="tree",_t("letter").hidden=n!=="letter",_t("open").hidden=n!=="tree"||!ki.paragraphs,_t("show").hidden=n!=="tree"||ki.paragraphs&&!an,_t("notice").hidden=n!=="tree"||!_t("notice").textContent,Wn&&(Wn.reading=n==="letter",n==="letter"&&Wn.resetView()),n!=="show"&&jc.cancel()}function Lr(){clearTimeout(ja),document.querySelector(".page").classList.add("complete"),_t("show").hidden=!1,an=!0,_t("label").textContent="\u518D\u8BFB\u4E00\u904D",Zn.classList.add("read")}function cg(){_r(),$a("letter"),_t("letter").scrollTop=0,an||Vr?Lr():(document.querySelector(".page").classList.remove("complete"),ja=setTimeout(Lr,Kc))}function tl(){$a("tree"),an&&(_t("fireLabel").textContent="\u770B\u70DF\u82B1")}function hg(){_r(),$a("show"),Wn&&Wn.resetView(),jc.play({fireworkText:ki.fireworkText},tl,{standalone:!1})}_t("open").onclick=()=>{_t("fireLabel").textContent="\u4E00\u8D77\u770B\u70DF\u82B1",cg()};_t("back").onclick=tl;_t("show").onclick=hg;document.querySelector(".page").onclick=()=>{an||Lr()};window.addEventListener("keydown",n=>{!ki||n.altKey||n.ctrlKey||n.metaKey||n.repeat||(n.key==="Escape"&&Zn.dataset.view!=="tree"&&tl(),n.key.toLowerCase()==="m"&&_t("music").click(),n.key==="Enter"&&Zn.dataset.view==="letter"&&!an&&(n.preventDefault(),Lr()))});function $c(n){return Uint8Array.from(atob(n),t=>t.charCodeAt(0))}async function ug(){if(window.offlineLetter)return window.offlineLetter;let n=location.hash.slice(1).split(/[?&]/)[0];if(!n)return null;if(!/^[0-9a-f]{64}$/i.test(n))throw Error("\u8BF7\u7528\u5B8C\u6574\u7684\u5206\u4EAB\u94FE\u63A5\u6253\u5F00\u8FD9\u5C01\u4FE1");if(!globalThis.crypto?.subtle)throw Error("\u8BF7\u7528\u6700\u65B0\u7248 Safari \u6216 Chrome \u6253\u5F00\u5B8C\u6574\u94FE\u63A5");let t=Uint8Array.from(n.match(/../g),r=>parseInt(r,16)),e=await crypto.subtle.importKey("raw",t,"AES-GCM",!1,["decrypt"]),i=$c(window.sealedLetter),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},e,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}async function dg(){let n;try{n=await ug()}catch(t){_t("notice").textContent=t.message.startsWith("\u8BF7\u7528")?t.message:"\u8BF7\u7528\u5B8C\u6574\u7684\u5206\u4EAB\u94FE\u63A5\u6253\u5F00\u8FD9\u5C01\u4FE1",_t("notice").hidden=!1}if(n?.font)try{let t=new FontFace("Long Cang",$c(n.font));document.fonts.add(t),await t.load()}catch{}lg(n||{greeting:"\u5723\u8BDE\u5FEB\u4E50\uFF01",fireworkText:"\u5723\u8BDE\u5FEB\u4E50"})}window.addEventListener("hashchange",()=>location.reload());dg();ag();})();
