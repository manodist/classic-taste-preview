import{c as Nr,S as Or,N as Rt,V as ct,C as Ke,F as lr,M as kt,a as De,R as Fr,W as zt,b as tt,L as $t,H as gn,U as It,D as Tt,B as _t,d as jt,t as Br,e as Gr,f as vn,p as Hr,w as Bt,g as Vr,E as kr,h as ft,P as un,A as zr,i as xt,j as hn,k as Yn,l as en,m as tn,n as cr,o as Wr,q as Gt,r as mn,s as Xr,u as Yr,v as qt,O as qr,x as Kr,y as $r,z as Zr,G as Qr,I as Jr,J as jr,K as ea,Q as ta,T as na,X as ia,Y as ra,Z as aa,_ as oa,$ as sa,a0 as la,a1 as ca,a2 as fa,a3 as xn,a4 as Ht,a5 as on,a6 as ua,a7 as Qt,a8 as da,a9 as pa,aa as ha,ab as ma,ac as fr,ad as _a,ae as ga,af as va,ag as Ea,ah as Ge,ai as Sa,aj as Ma,ak as Ta,al as Nt,am as qn,an as Jt,ao as At,ap as ur,aq as yt,ar as Mt,as as _n,at as dr,au as pr,av as sn,aw as hr,ax as mr,ay as xa,az as Aa,aA as Ra,aB as _r,aC as wt,aD as ba,aE as Ca,aF as Pa,aG as Ua,aH as La,aI as gr,aJ as Da,aK as vr,aL as Er,aM as An,aN as Rn,aO as bn,aP as Cn,aQ as Ye,aR as ii,aS as ri,aT as ai,aU as oi,aV as si,aW as li,aX as ci,aY as fi,aZ as ui,a_ as di,a$ as pi,b0 as hi,b1 as mi,b2 as _i,b3 as gi,b4 as vi,b5 as Ei,b6 as Si,b7 as Mi,b8 as Ti,b9 as xi,ba as Pn,bb as Ai,bc as Ri,bd as wa,be as bi,bf as Ci,bg as Pi,bh as On,bi as Fn,bj as Bn,bk as Gn,bl as Hn,bm as Vn,bn as kn,bo as ya,bp as Ui,bq as Ia,br as dn,bs as Na,bt as Li,bu as Di,bv as wi,bw as zn,bx as Wn,by as Oa,bz as Sr,bA as Fa,bB as En,bC as Ba,bD as Ga,bE as Mr,bF as Kn,bG as yi,bH as Tr,bI as Ii,bJ as xr,bK as nn,bL as Wt,bM as Ha,bN as Va,bO as ka,bP as za,bQ as Wa,bR as Ni,bS as lt,bT as Xa,bU as Ya,bV as qa,bW as Ka,bX as $a,bY as Za,bZ as Qa,b_ as Ja,b$ as ja,c0 as eo,c1 as to,c2 as no,c3 as io,c4 as ro,c5 as ao,c6 as oo,c7 as so,c8 as lo,c9 as Oi,ca as co}from"./geometry-C-Ix9zTS.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ar(){let e=null,n=!1,t=null,i=null;function o(a,d){t(a,d),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function fo(e){const n=new WeakMap;function t(f,v){const E=f.array,_=f.usage,T=E.byteLength,m=e.createBuffer();e.bindBuffer(v,m),e.bufferData(v,E,_),f.onUploadCallback();let S;if(E instanceof Float32Array)S=e.FLOAT;else if(E instanceof Uint16Array)f.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)S=e.SHORT;else if(E instanceof Uint32Array)S=e.UNSIGNED_INT;else if(E instanceof Int32Array)S=e.INT;else if(E instanceof Int8Array)S=e.BYTE;else if(E instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:m,type:S,bytesPerElement:E.BYTES_PER_ELEMENT,version:f.version,size:T}}function i(f,v,E){const _=v.array,T=v.updateRanges;if(e.bindBuffer(E,f),T.length===0)e.bufferSubData(E,0,_);else{T.sort((S,U)=>S.start-U.start);let m=0;for(let S=1;S<T.length;S++){const U=T[m],P=T[S];P.start<=U.start+U.count+1?U.count=Math.max(U.count,P.start+P.count-U.start):(++m,T[m]=P)}T.length=m+1;for(let S=0,U=T.length;S<U;S++){const P=T[S];e.bufferSubData(E,P.start*_.BYTES_PER_ELEMENT,_,P.start,P.count)}v.clearUpdateRanges()}v.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);const v=n.get(f);v&&(e.deleteBuffer(v.buffer),n.delete(f))}function d(f,v){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=n.get(f);(!_||_.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const E=n.get(f);if(E===void 0)n.set(f,t(f,v));else if(E.version<f.version){if(E.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(E.buffer,f,v),E.version=f.version}}return{get:o,remove:a,update:d}}var uo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,po=`#ifdef USE_ALPHAHASH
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
#endif`,ho=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_o=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,go=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vo=`#ifdef USE_AOMAP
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
#endif`,Eo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,So=`#ifdef USE_BATCHING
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
#endif`,Mo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,To=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ao=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ro=`#ifdef USE_IRIDESCENCE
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
#endif`,bo=`#ifdef USE_BUMPMAP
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
#endif`,Co=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Po=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Do=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Io=`#if defined( USE_COLOR_ALPHA )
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
#endif`,No=`#define PI 3.141592653589793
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
} // validated`,Oo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fo=`vec3 transformedNormal = objectNormal;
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
#endif`,Bo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Go=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ho=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ko="gl_FragColor = linearToOutputTexel( gl_FragColor );",zo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wo=`#ifdef USE_ENVMAP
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
#endif`,Xo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yo=`#ifdef USE_ENVMAP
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
#endif`,qo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ko=`#ifdef USE_ENVMAP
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
#endif`,$o=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jo=`#ifdef USE_GRADIENTMAP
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
}`,es=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ts=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ns=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,is=`uniform bool receiveShadow;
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
#endif`,rs=`#ifdef USE_ENVMAP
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
#endif`,as=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,os=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ss=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ls=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cs=`PhysicalMaterial material;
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
#endif`,fs=`struct PhysicalMaterial {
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
}`,us=`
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
#endif`,ds=`#if defined( RE_IndirectDiffuse )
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
#endif`,ps=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hs=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ms=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_s=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gs=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Es=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ss=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ms=`#if defined( USE_POINTS_UV )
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
#endif`,Ts=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,As=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rs=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cs=`#ifdef USE_MORPHTARGETS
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
#endif`,Ps=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Us=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ls=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ds=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ws=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ys=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Is=`#ifdef USE_NORMALMAP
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
#endif`,Ns=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Os=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fs=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bs=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gs=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hs=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vs=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ks=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zs=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ws=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xs=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ys=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ks=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$s=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zs=`float getShadowMask() {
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
}`,Qs=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Js=`#ifdef USE_SKINNING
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
#endif`,js=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,el=`#ifdef USE_SKINNING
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
#endif`,tl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,il=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,al=`#ifdef USE_TRANSMISSION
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
#endif`,ol=`#ifdef USE_TRANSMISSION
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
#endif`,sl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ll=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ul=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dl=`uniform sampler2D t2D;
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
}`,pl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_l=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gl=`#include <common>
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
}`,vl=`#if DEPTH_PACKING == 3200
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
}`,El=`#define DISTANCE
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
}`,Sl=`#define DISTANCE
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
}`,Ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xl=`uniform float scale;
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
}`,Al=`uniform vec3 diffuse;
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
}`,Rl=`#include <common>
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
}`,bl=`uniform vec3 diffuse;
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
}`,Cl=`#define LAMBERT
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
}`,Pl=`#define LAMBERT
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
}`,Ul=`#define MATCAP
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
}`,Ll=`#define MATCAP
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
}`,Dl=`#define NORMAL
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
}`,wl=`#define NORMAL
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
}`,yl=`#define PHONG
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
}`,Il=`#define PHONG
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
}`,Nl=`#define STANDARD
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
}`,Ol=`#define STANDARD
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
}`,Fl=`#define TOON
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
}`,Bl=`#define TOON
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
}`,Gl=`uniform float size;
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
}`,Hl=`uniform vec3 diffuse;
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
}`,Vl=`#include <common>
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
}`,kl=`uniform vec3 color;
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
}`,zl=`uniform float rotation;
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
}`,Wl=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:uo,alphahash_pars_fragment:po,alphamap_fragment:ho,alphamap_pars_fragment:mo,alphatest_fragment:_o,alphatest_pars_fragment:go,aomap_fragment:vo,aomap_pars_fragment:Eo,batching_pars_vertex:So,batching_vertex:Mo,begin_vertex:To,beginnormal_vertex:xo,bsdfs:Ao,iridescence_fragment:Ro,bumpmap_pars_fragment:bo,clipping_planes_fragment:Co,clipping_planes_pars_fragment:Po,clipping_planes_pars_vertex:Uo,clipping_planes_vertex:Lo,color_fragment:Do,color_pars_fragment:wo,color_pars_vertex:yo,color_vertex:Io,common:No,cube_uv_reflection_fragment:Oo,defaultnormal_vertex:Fo,displacementmap_pars_vertex:Bo,displacementmap_vertex:Go,emissivemap_fragment:Ho,emissivemap_pars_fragment:Vo,colorspace_fragment:ko,colorspace_pars_fragment:zo,envmap_fragment:Wo,envmap_common_pars_fragment:Xo,envmap_pars_fragment:Yo,envmap_pars_vertex:qo,envmap_physical_pars_fragment:rs,envmap_vertex:Ko,fog_vertex:$o,fog_pars_vertex:Zo,fog_fragment:Qo,fog_pars_fragment:Jo,gradientmap_pars_fragment:jo,lightmap_pars_fragment:es,lights_lambert_fragment:ts,lights_lambert_pars_fragment:ns,lights_pars_begin:is,lights_toon_fragment:as,lights_toon_pars_fragment:os,lights_phong_fragment:ss,lights_phong_pars_fragment:ls,lights_physical_fragment:cs,lights_physical_pars_fragment:fs,lights_fragment_begin:us,lights_fragment_maps:ds,lights_fragment_end:ps,logdepthbuf_fragment:hs,logdepthbuf_pars_fragment:ms,logdepthbuf_pars_vertex:_s,logdepthbuf_vertex:gs,map_fragment:vs,map_pars_fragment:Es,map_particle_fragment:Ss,map_particle_pars_fragment:Ms,metalnessmap_fragment:Ts,metalnessmap_pars_fragment:xs,morphinstance_vertex:As,morphcolor_vertex:Rs,morphnormal_vertex:bs,morphtarget_pars_vertex:Cs,morphtarget_vertex:Ps,normal_fragment_begin:Us,normal_fragment_maps:Ls,normal_pars_fragment:Ds,normal_pars_vertex:ws,normal_vertex:ys,normalmap_pars_fragment:Is,clearcoat_normal_fragment_begin:Ns,clearcoat_normal_fragment_maps:Os,clearcoat_pars_fragment:Fs,iridescence_pars_fragment:Bs,opaque_fragment:Gs,packing:Hs,premultiplied_alpha_fragment:Vs,project_vertex:ks,dithering_fragment:zs,dithering_pars_fragment:Ws,roughnessmap_fragment:Xs,roughnessmap_pars_fragment:Ys,shadowmap_pars_fragment:qs,shadowmap_pars_vertex:Ks,shadowmap_vertex:$s,shadowmask_pars_fragment:Zs,skinbase_vertex:Qs,skinning_pars_vertex:Js,skinning_vertex:js,skinnormal_vertex:el,specularmap_fragment:tl,specularmap_pars_fragment:nl,tonemapping_fragment:il,tonemapping_pars_fragment:rl,transmission_fragment:al,transmission_pars_fragment:ol,uv_pars_fragment:sl,uv_pars_vertex:ll,uv_vertex:cl,worldpos_vertex:fl,background_vert:ul,background_frag:dl,backgroundCube_vert:pl,backgroundCube_frag:hl,cube_vert:ml,cube_frag:_l,depth_vert:gl,depth_frag:vl,distanceRGBA_vert:El,distanceRGBA_frag:Sl,equirect_vert:Ml,equirect_frag:Tl,linedashed_vert:xl,linedashed_frag:Al,meshbasic_vert:Rl,meshbasic_frag:bl,meshlambert_vert:Cl,meshlambert_frag:Pl,meshmatcap_vert:Ul,meshmatcap_frag:Ll,meshnormal_vert:Dl,meshnormal_frag:wl,meshphong_vert:yl,meshphong_frag:Il,meshphysical_vert:Nl,meshphysical_frag:Ol,meshtoon_vert:Fl,meshtoon_frag:Bl,points_vert:Gl,points_frag:Hl,shadow_vert:Vl,shadow_frag:kl,sprite_vert:zl,sprite_frag:Wl},ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Et={basic:{uniforms:lt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:lt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:lt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:lt([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:lt([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:lt([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:lt([ee.points,ee.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:lt([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:lt([ee.common,ee.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:lt([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:lt([ee.sprite,ee.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:lt([ee.common,ee.displacementmap,{referencePosition:{value:new De},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:lt([ee.lights,ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Et.physical={uniforms:lt([Et.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};const ln={r:0,b:0,g:0},Pt=new Tr,Xl=new kt;function Yl(e,n,t,i,o,a,d){const f=new Ke(0);let v=a===!0?0:1,E,_,T=null,m=0,S=null;function U(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:n).get(M)),M}function P(b){let M=!1;const H=U(b);H===null?r(f,v):H&&H.isColor&&(r(H,1),M=!0);const D=e.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,d):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function c(b,M){const H=U(M);H&&(H.isCubeTexture||H.mapping===En)?(_===void 0&&(_=new At(new Kn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:yi(Et.backgroundCube.uniforms),vertexShader:Et.backgroundCube.vertexShader,fragmentShader:Et.backgroundCube.fragmentShader,side:_t,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(D,N,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),Pt.copy(M.backgroundRotation),Pt.x*=-1,Pt.y*=-1,Pt.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Pt.y*=-1,Pt.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Xl.makeRotationFromEuler(Pt)),_.material.toneMapped=tt.getTransfer(H.colorSpace)!==Ye,(T!==H||m!==H.version||S!==e.toneMapping)&&(_.material.needsUpdate=!0,T=H,m=H.version,S=e.toneMapping),_.layers.enableAll(),b.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(E===void 0&&(E=new At(new mr(2,2),new Nt({name:"BackgroundMaterial",uniforms:yi(Et.background.uniforms),vertexShader:Et.background.vertexShader,fragmentShader:Et.background.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(E)),E.material.uniforms.t2D.value=H,E.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,E.material.toneMapped=tt.getTransfer(H.colorSpace)!==Ye,H.matrixAutoUpdate===!0&&H.updateMatrix(),E.material.uniforms.uvTransform.value.copy(H.matrix),(T!==H||m!==H.version||S!==e.toneMapping)&&(E.material.needsUpdate=!0,T=H,m=H.version,S=e.toneMapping),E.layers.enableAll(),b.unshift(E,E.geometry,E.material,0,0,null))}function r(b,M){b.getRGB(ln,Mr(e)),i.buffers.color.setClear(ln.r,ln.g,ln.b,M,d)}function I(){_!==void 0&&(_.geometry.dispose(),_.material.dispose()),E!==void 0&&(E.geometry.dispose(),E.material.dispose())}return{getClearColor:function(){return f},setClearColor:function(b,M=1){f.set(b),v=M,r(f,v)},getClearAlpha:function(){return v},setClearAlpha:function(b){v=b,r(f,v)},render:P,addToRenderList:c,dispose:I}}function ql(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=m(null);let a=o,d=!1;function f(u,C,q,V,Y){let Q=!1;const z=T(V,q,C);a!==z&&(a=z,E(a.object)),Q=S(u,V,q,Y),Q&&U(u,V,q,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,M(u,C,q,V),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function v(){return e.createVertexArray()}function E(u){return e.bindVertexArray(u)}function _(u){return e.deleteVertexArray(u)}function T(u,C,q){const V=q.wireframe===!0;let Y=i[u.id];Y===void 0&&(Y={},i[u.id]=Y);let Q=Y[C.id];Q===void 0&&(Q={},Y[C.id]=Q);let z=Q[V];return z===void 0&&(z=m(v()),Q[V]=z),z}function m(u){const C=[],q=[],V=[];for(let Y=0;Y<t;Y++)C[Y]=0,q[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:q,attributeDivisors:V,object:u,attributes:{},index:null}}function S(u,C,q,V){const Y=a.attributes,Q=C.attributes;let z=0;const j=q.getAttributes();for(const F in j)if(j[F].location>=0){const Me=Y[F];let Ue=Q[F];if(Ue===void 0&&(F==="instanceMatrix"&&u.instanceMatrix&&(Ue=u.instanceMatrix),F==="instanceColor"&&u.instanceColor&&(Ue=u.instanceColor)),Me===void 0||Me.attribute!==Ue||Ue&&Me.data!==Ue.data)return!0;z++}return a.attributesNum!==z||a.index!==V}function U(u,C,q,V){const Y={},Q=C.attributes;let z=0;const j=q.getAttributes();for(const F in j)if(j[F].location>=0){let Me=Q[F];Me===void 0&&(F==="instanceMatrix"&&u.instanceMatrix&&(Me=u.instanceMatrix),F==="instanceColor"&&u.instanceColor&&(Me=u.instanceColor));const Ue={};Ue.attribute=Me,Me&&Me.data&&(Ue.data=Me.data),Y[F]=Ue,z++}a.attributes=Y,a.attributesNum=z,a.index=V}function P(){const u=a.newAttributes;for(let C=0,q=u.length;C<q;C++)u[C]=0}function c(u){r(u,0)}function r(u,C){const q=a.newAttributes,V=a.enabledAttributes,Y=a.attributeDivisors;q[u]=1,V[u]===0&&(e.enableVertexAttribArray(u),V[u]=1),Y[u]!==C&&(e.vertexAttribDivisor(u,C),Y[u]=C)}function I(){const u=a.newAttributes,C=a.enabledAttributes;for(let q=0,V=C.length;q<V;q++)C[q]!==u[q]&&(e.disableVertexAttribArray(q),C[q]=0)}function b(u,C,q,V,Y,Q,z){z===!0?e.vertexAttribIPointer(u,C,q,Y,Q):e.vertexAttribPointer(u,C,q,V,Y,Q)}function M(u,C,q,V){P();const Y=V.attributes,Q=q.getAttributes(),z=C.defaultAttributeValues;for(const j in Q){const F=Q[j];if(F.location>=0){let me=Y[j];if(me===void 0&&(j==="instanceMatrix"&&u.instanceMatrix&&(me=u.instanceMatrix),j==="instanceColor"&&u.instanceColor&&(me=u.instanceColor)),me!==void 0){const Me=me.normalized,Ue=me.itemSize,He=n.get(me);if(He===void 0)continue;const Ze=He.buffer,k=He.type,J=He.bytesPerElement,de=k===e.INT||k===e.UNSIGNED_INT||me.gpuType===_r;if(me.isInterleavedBufferAttribute){const ie=me.data,Se=ie.stride,Ae=me.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<F.locationSize;Le++)r(F.location+Le,ie.meshPerAttribute);u.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<F.locationSize;Le++)c(F.location+Le);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let Le=0;Le<F.locationSize;Le++)b(F.location+Le,Ue/F.locationSize,k,Me,Se*J,(Ae+Ue/F.locationSize*Le)*J,de)}else{if(me.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)r(F.location+ie,me.meshPerAttribute);u.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ie=0;ie<F.locationSize;ie++)c(F.location+ie);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let ie=0;ie<F.locationSize;ie++)b(F.location+ie,Ue/F.locationSize,k,Me,Ue*J,Ue/F.locationSize*ie*J,de)}}else if(z!==void 0){const Me=z[j];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(F.location,Me);break;case 3:e.vertexAttrib3fv(F.location,Me);break;case 4:e.vertexAttrib4fv(F.location,Me);break;default:e.vertexAttrib1fv(F.location,Me)}}}}I()}function H(){B();for(const u in i){const C=i[u];for(const q in C){const V=C[q];for(const Y in V)_(V[Y].object),delete V[Y];delete C[q]}delete i[u]}}function D(u){if(i[u.id]===void 0)return;const C=i[u.id];for(const q in C){const V=C[q];for(const Y in V)_(V[Y].object),delete V[Y];delete C[q]}delete i[u.id]}function N(u){for(const C in i){const q=i[C];if(q[u.id]===void 0)continue;const V=q[u.id];for(const Y in V)_(V[Y].object),delete V[Y];delete q[u.id]}}function B(){h(),d=!0,a!==o&&(a=o,E(a.object))}function h(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:B,resetDefaultState:h,dispose:H,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:P,enableAttribute:c,disableUnusedAttributes:I}}function Kl(e,n,t){let i;function o(E){i=E}function a(E,_){e.drawArrays(i,E,_),t.update(_,i,1)}function d(E,_,T){T!==0&&(e.drawArraysInstanced(i,E,_,T),t.update(_,i,T))}function f(E,_,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,E,0,_,0,T);let S=0;for(let U=0;U<T;U++)S+=_[U];t.update(S,i,1)}function v(E,_,T,m){if(T===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let U=0;U<E.length;U++)d(E[U],_[U],m[U]);else{S.multiDrawArraysInstancedWEBGL(i,E,0,_,0,m,0,T);let U=0;for(let P=0;P<T;P++)U+=_[P]*m[P];t.update(U,i,1)}}this.setMode=o,this.render=a,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=v}function $l(e,n,t,i){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(N){return!(N!==xt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(N){const B=N===gn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==It&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==wt&&!B)}function v(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=t.precision!==void 0?t.precision:"highp";const _=v(E);_!==E&&(console.warn("THREE.WebGLRenderer:",E,"not supported, using",_,"instead."),E=_);const T=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),U=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),I=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),H=U>0,D=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:f,precision:E,logarithmicDepthBuffer:T,reverseDepthBuffer:m,maxTextures:S,maxVertexTextures:U,maxTextureSize:P,maxCubemapSize:c,maxAttributes:r,maxVertexUniforms:I,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:H,maxSamples:D}}function Zl(e){const n=this;let t=null,i=0,o=!1,a=!1;const d=new Ea,f=new Ge,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(T,m){const S=T.length!==0||m||i!==0||o;return o=m,i=T.length,S},this.beginShadows=function(){a=!0,_(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(T,m){t=_(T,m,0)},this.setState=function(T,m,S){const U=T.clippingPlanes,P=T.clipIntersection,c=T.clipShadows,r=e.get(T);if(!o||U===null||U.length===0||a&&!c)a?_(null):E();else{const I=a?0:i,b=I*4;let M=r.clippingState||null;v.value=M,M=_(U,m,b,S);for(let H=0;H!==b;++H)M[H]=t[H];r.clippingState=M,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=I}};function E(){v.value!==t&&(v.value=t,v.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function _(T,m,S,U){const P=T!==null?T.length:0;let c=null;if(P!==0){if(c=v.value,U!==!0||c===null){const r=S+P*4,I=m.matrixWorldInverse;f.getNormalMatrix(I),(c===null||c.length<r)&&(c=new Float32Array(r));for(let b=0,M=S;b!==P;++b,M+=4)d.copy(T[b]).applyMatrix4(I,f),d.normal.toArray(c,M),c[M+3]=d.constant}v.value=c,v.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,c}}function Ql(e){let n=new WeakMap;function t(d,f){return f===zn?d.mapping=nn:f===Wn&&(d.mapping=Wt),d}function i(d){if(d&&d.isTexture){const f=d.mapping;if(f===zn||f===Wn)if(n.has(d)){const v=n.get(d).texture;return t(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const E=new Oa(v.height);return E.fromEquirectangularTexture(e,d),n.set(d,E),d.addEventListener("dispose",o),t(E.texture,d.mapping)}else return null}}return d}function o(d){const f=d.target;f.removeEventListener("dispose",o);const v=n.get(f);v!==void 0&&(n.delete(f),v.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const Vt=4,Fi=[.125,.215,.35,.446,.526,.582],Dt=20,Un=new Ha,Bi=new Ke;let Ln=null,Dn=0,wn=0,yn=!1;const Lt=(1+Math.sqrt(5))/2,Ft=1/Lt,Gi=[new De(-Lt,Ft,0),new De(Lt,Ft,0),new De(-Ft,0,Lt),new De(Ft,0,Lt),new De(0,Lt,-Ft),new De(0,Lt,Ft),new De(-1,1,-1),new De(1,1,-1),new De(-1,1,1),new De(1,1,1)];class Hi{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,o=100){Ln=this._renderer.getRenderTarget(),Dn=this._renderer.getActiveCubeFace(),wn=this._renderer.getActiveMipmapLevel(),yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(n,i,o,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ki(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ln,Dn,wn),this._renderer.xr.enabled=yn,n.scissorTest=!1,cn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===nn||n.mapping===Wt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ln=this._renderer.getRenderTarget(),Dn=this._renderer.getActiveCubeFace(),wn=this._renderer.getActiveMipmapLevel(),yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:gn,format:xt,colorSpace:vn,depthBuffer:!1},o=Vi(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vi(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jl(a)),this._blurMaterial=jl(a,n,t)}return o}_compileMaterial(n){const t=new At(this._lodPlanes[0],n);this._renderer.compile(t,Un)}_sceneToCubeUV(n,t,i,o){const f=new un(90,1,t,i),v=[1,-1,1,1,1,1],E=[1,1,1,-1,-1,-1],_=this._renderer,T=_.autoClear,m=_.toneMapping;_.getClearColor(Bi),_.toneMapping=Rt,_.autoClear=!1;const S=new Va({name:"PMREM.Background",side:_t,depthWrite:!1,depthTest:!1}),U=new At(new Kn,S);let P=!1;const c=n.background;c?c.isColor&&(S.color.copy(c),n.background=null,P=!0):(S.color.copy(Bi),P=!0);for(let r=0;r<6;r++){const I=r%3;I===0?(f.up.set(0,v[r],0),f.lookAt(E[r],0,0)):I===1?(f.up.set(0,0,v[r]),f.lookAt(0,E[r],0)):(f.up.set(0,v[r],0),f.lookAt(0,0,E[r]));const b=this._cubeSize;cn(o,I*b,r>2?b:0,b,b),_.setRenderTarget(o),P&&_.render(U,f),_.render(n,f)}U.geometry.dispose(),U.material.dispose(),_.toneMapping=m,_.autoClear=T,n.background=c}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===nn||n.mapping===Wt;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=zi()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ki());const a=o?this._cubemapMaterial:this._equirectMaterial,d=new At(this._lodPlanes[0],a),f=a.uniforms;f.envMap.value=n;const v=this._cubeSize;cn(t,0,0,3*v,2*v),i.setRenderTarget(t),i.render(d,Un)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const d=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),f=Gi[(o-a-1)%Gi.length];this._blur(n,a-1,a,d,f)}t.autoClear=i}_blur(n,t,i,o,a){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,o,"latitudinal",a),this._halfBlur(d,n,i,i,o,"longitudinal",a)}_halfBlur(n,t,i,o,a,d,f){const v=this._renderer,E=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,T=new At(this._lodPlanes[o],E),m=E.uniforms,S=this._sizeLods[i]-1,U=isFinite(a)?Math.PI/(2*S):2*Math.PI/(2*Dt-1),P=a/U,c=isFinite(a)?1+Math.floor(_*P):Dt;c>Dt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Dt}`);const r=[];let I=0;for(let N=0;N<Dt;++N){const B=N/P,h=Math.exp(-B*B/2);r.push(h),N===0?I+=h:N<c&&(I+=2*h)}for(let N=0;N<r.length;N++)r[N]=r[N]/I;m.envMap.value=n.texture,m.samples.value=c,m.weights.value=r,m.latitudinal.value=d==="latitudinal",f&&(m.poleAxis.value=f);const{_lodMax:b}=this;m.dTheta.value=U,m.mipInt.value=b-i;const M=this._sizeLods[o],H=3*M*(o>b-Vt?o-b+Vt:0),D=4*(this._cubeSize-M);cn(t,H,D,3*M,2*M),v.setRenderTarget(t),v.render(T,Un)}}function Jl(e){const n=[],t=[],i=[];let o=e;const a=e-Vt+1+Fi.length;for(let d=0;d<a;d++){const f=Math.pow(2,o);t.push(f);let v=1/f;d>e-Vt?v=Fi[d-e+Vt-1]:d===0&&(v=0),i.push(v);const E=1/(f-2),_=-E,T=1+E,m=[_,_,T,_,T,T,_,_,T,T,_,T],S=6,U=6,P=3,c=2,r=1,I=new Float32Array(P*U*S),b=new Float32Array(c*U*S),M=new Float32Array(r*U*S);for(let D=0;D<S;D++){const N=D%3*2/3-1,B=D>2?0:-1,h=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];I.set(h,P*U*D),b.set(m,c*U*D);const u=[D,D,D,D,D,D];M.set(u,r*U*D)}const H=new qn;H.setAttribute("position",new Jt(I,P)),H.setAttribute("uv",new Jt(b,c)),H.setAttribute("faceIndex",new Jt(M,r)),n.push(H),o>Vt&&o--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Vi(e,n,t){const i=new zt(e,n,t);return i.texture.mapping=En,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cn(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function jl(e,n,t){const i=new Float32Array(Dt),o=new De(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Dt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:$n(),fragmentShader:`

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
		`,blending:yt,depthTest:!1,depthWrite:!1})}function ki(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$n(),fragmentShader:`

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
		`,blending:yt,depthTest:!1,depthWrite:!1})}function zi(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yt,depthTest:!1,depthWrite:!1})}function $n(){return`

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
	`}function ec(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const v=f.mapping,E=v===zn||v===Wn,_=v===nn||v===Wt;if(E||_){let T=n.get(f);const m=T!==void 0?T.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return t===null&&(t=new Hi(e)),T=E?t.fromEquirectangular(f,T):t.fromCubemap(f,T),T.texture.pmremVersion=f.pmremVersion,n.set(f,T),T.texture;if(T!==void 0)return T.texture;{const S=f.image;return E&&S&&S.height>0||_&&S&&o(S)?(t===null&&(t=new Hi(e)),T=E?t.fromEquirectangular(f):t.fromCubemap(f),T.texture.pmremVersion=f.pmremVersion,n.set(f,T),f.addEventListener("dispose",a),T.texture):null}}}return f}function o(f){let v=0;const E=6;for(let _=0;_<E;_++)f[_]!==void 0&&v++;return v===E}function a(f){const v=f.target;v.removeEventListener("dispose",a);const E=n.get(v);E!==void 0&&(n.delete(v),E.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function tc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Bt("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function nc(e,n,t,i){const o={},a=new WeakMap;function d(T){const m=T.target;m.index!==null&&n.remove(m.index);for(const U in m.attributes)n.remove(m.attributes[U]);m.removeEventListener("dispose",d),delete o[m.id];const S=a.get(m);S&&(n.remove(S),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function f(T,m){return o[m.id]===!0||(m.addEventListener("dispose",d),o[m.id]=!0,t.memory.geometries++),m}function v(T){const m=T.attributes;for(const S in m)n.update(m[S],e.ARRAY_BUFFER)}function E(T){const m=[],S=T.index,U=T.attributes.position;let P=0;if(S!==null){const I=S.array;P=S.version;for(let b=0,M=I.length;b<M;b+=3){const H=I[b+0],D=I[b+1],N=I[b+2];m.push(H,D,D,N,N,H)}}else if(U!==void 0){const I=U.array;P=U.version;for(let b=0,M=I.length/3-1;b<M;b+=3){const H=b+0,D=b+1,N=b+2;m.push(H,D,D,N,N,H)}}else return;const c=new(Wa(m)?ka:za)(m,1);c.version=P;const r=a.get(T);r&&n.remove(r),a.set(T,c)}function _(T){const m=a.get(T);if(m){const S=T.index;S!==null&&m.version<S.version&&E(T)}else E(T);return a.get(T)}return{get:f,update:v,getWireframeAttribute:_}}function ic(e,n,t){let i;function o(m){i=m}let a,d;function f(m){a=m.type,d=m.bytesPerElement}function v(m,S){e.drawElements(i,S,a,m*d),t.update(S,i,1)}function E(m,S,U){U!==0&&(e.drawElementsInstanced(i,S,a,m*d,U),t.update(S,i,U))}function _(m,S,U){if(U===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,a,m,0,U);let c=0;for(let r=0;r<U;r++)c+=S[r];t.update(c,i,1)}function T(m,S,U,P){if(U===0)return;const c=n.get("WEBGL_multi_draw");if(c===null)for(let r=0;r<m.length;r++)E(m[r]/d,S[r],P[r]);else{c.multiDrawElementsInstancedWEBGL(i,S,0,a,m,0,P,0,U);let r=0;for(let I=0;I<U;I++)r+=S[I]*P[I];t.update(r,i,1)}}this.setMode=o,this.setIndex=f,this.render=v,this.renderInstances=E,this.renderMultiDraw=_,this.renderMultiDrawInstances=T}function rc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,d,f){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=f*(a/3);break;case e.LINES:t.lines+=f*(a/2);break;case e.LINE_STRIP:t.lines+=f*(a-1);break;case e.LINE_LOOP:t.lines+=f*a;break;case e.POINTS:t.points+=f*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function ac(e,n,t){const i=new WeakMap,o=new ct;function a(d,f,v){const E=d.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,T=_!==void 0?_.length:0;let m=i.get(f);if(m===void 0||m.count!==T){let h=function(){N.dispose(),i.delete(f),f.removeEventListener("dispose",h)};m!==void 0&&m.texture.dispose();const S=f.morphAttributes.position!==void 0,U=f.morphAttributes.normal!==void 0,P=f.morphAttributes.color!==void 0,c=f.morphAttributes.position||[],r=f.morphAttributes.normal||[],I=f.morphAttributes.color||[];let b=0;S===!0&&(b=1),U===!0&&(b=2),P===!0&&(b=3);let M=f.attributes.position.count*b,H=1;M>n.maxTextureSize&&(H=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const D=new Float32Array(M*H*4*T),N=new Sr(D,M,H,T);N.type=wt,N.needsUpdate=!0;const B=b*4;for(let u=0;u<T;u++){const C=c[u],q=r[u],V=I[u],Y=M*H*4*u;for(let Q=0;Q<C.count;Q++){const z=Q*B;S===!0&&(o.fromBufferAttribute(C,Q),D[Y+z+0]=o.x,D[Y+z+1]=o.y,D[Y+z+2]=o.z,D[Y+z+3]=0),U===!0&&(o.fromBufferAttribute(q,Q),D[Y+z+4]=o.x,D[Y+z+5]=o.y,D[Y+z+6]=o.z,D[Y+z+7]=0),P===!0&&(o.fromBufferAttribute(V,Q),D[Y+z+8]=o.x,D[Y+z+9]=o.y,D[Y+z+10]=o.z,D[Y+z+11]=V.itemSize===4?o.w:1)}}m={count:T,texture:N,size:new ft(M,H)},i.set(f,m),f.addEventListener("dispose",h)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let S=0;for(let P=0;P<E.length;P++)S+=E[P];const U=f.morphTargetsRelative?1:1-S;v.getUniforms().setValue(e,"morphTargetBaseInfluence",U),v.getUniforms().setValue(e,"morphTargetInfluences",E)}v.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),v.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:a}}function oc(e,n,t,i){let o=new WeakMap;function a(v){const E=i.render.frame,_=v.geometry,T=n.get(v,_);if(o.get(T)!==E&&(n.update(T),o.set(T,E)),v.isInstancedMesh&&(v.hasEventListener("dispose",f)===!1&&v.addEventListener("dispose",f),o.get(v)!==E&&(t.update(v.instanceMatrix,e.ARRAY_BUFFER),v.instanceColor!==null&&t.update(v.instanceColor,e.ARRAY_BUFFER),o.set(v,E))),v.isSkinnedMesh){const m=v.skeleton;o.get(m)!==E&&(m.update(),o.set(m,E))}return T}function d(){o=new WeakMap}function f(v){const E=v.target;E.removeEventListener("dispose",f),t.remove(E.instanceMatrix),E.instanceColor!==null&&t.remove(E.instanceColor)}return{update:a,dispose:d}}const Rr=new hr,Wi=new cr(1,1),br=new Sr,Cr=new to,Pr=new eo,Xi=[],Yi=[],qi=new Float32Array(16),Ki=new Float32Array(9),$i=new Float32Array(4);function Xt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let a=Xi[o];if(a===void 0&&(a=new Float32Array(o),Xi[o]=a),n!==0){i.toArray(a,0);for(let d=1,f=0;d!==n;++d)f+=t,e[d].toArray(a,f)}return a}function nt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function it(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Sn(e,n){let t=Yi[n];t===void 0&&(t=new Int32Array(n),Yi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function sc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function lc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2fv(this.addr,n),it(t,n)}}function cc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(nt(t,n))return;e.uniform3fv(this.addr,n),it(t,n)}}function fc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4fv(this.addr,n),it(t,n)}}function uc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;$i.set(i),e.uniformMatrix2fv(this.addr,!1,$i),it(t,i)}}function dc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;Ki.set(i),e.uniformMatrix3fv(this.addr,!1,Ki),it(t,i)}}function pc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(nt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),it(t,n)}else{if(nt(t,i))return;qi.set(i),e.uniformMatrix4fv(this.addr,!1,qi),it(t,i)}}function hc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function mc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2iv(this.addr,n),it(t,n)}}function _c(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(nt(t,n))return;e.uniform3iv(this.addr,n),it(t,n)}}function gc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4iv(this.addr,n),it(t,n)}}function vc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ec(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(nt(t,n))return;e.uniform2uiv(this.addr,n),it(t,n)}}function Sc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(nt(t,n))return;e.uniform3uiv(this.addr,n),it(t,n)}}function Mc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(nt(t,n))return;e.uniform4uiv(this.addr,n),it(t,n)}}function Tc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?(Wi.compareFunction=fr,a=Wi):a=Rr,t.setTexture2D(n||a,o)}function xc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||Cr,o)}function Ac(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||Pr,o)}function Rc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||br,o)}function bc(e){switch(e){case 5126:return sc;case 35664:return lc;case 35665:return cc;case 35666:return fc;case 35674:return uc;case 35675:return dc;case 35676:return pc;case 5124:case 35670:return hc;case 35667:case 35671:return mc;case 35668:case 35672:return _c;case 35669:case 35673:return gc;case 5125:return vc;case 36294:return Ec;case 36295:return Sc;case 36296:return Mc;case 35678:case 36198:case 36298:case 36306:case 35682:return Tc;case 35679:case 36299:case 36307:return xc;case 35680:case 36300:case 36308:case 36293:return Ac;case 36289:case 36303:case 36311:case 36292:return Rc}}function Cc(e,n){e.uniform1fv(this.addr,n)}function Pc(e,n){const t=Xt(n,this.size,2);e.uniform2fv(this.addr,t)}function Uc(e,n){const t=Xt(n,this.size,3);e.uniform3fv(this.addr,t)}function Lc(e,n){const t=Xt(n,this.size,4);e.uniform4fv(this.addr,t)}function Dc(e,n){const t=Xt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function wc(e,n){const t=Xt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function yc(e,n){const t=Xt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ic(e,n){e.uniform1iv(this.addr,n)}function Nc(e,n){e.uniform2iv(this.addr,n)}function Oc(e,n){e.uniform3iv(this.addr,n)}function Fc(e,n){e.uniform4iv(this.addr,n)}function Bc(e,n){e.uniform1uiv(this.addr,n)}function Gc(e,n){e.uniform2uiv(this.addr,n)}function Hc(e,n){e.uniform3uiv(this.addr,n)}function Vc(e,n){e.uniform4uiv(this.addr,n)}function kc(e,n,t){const i=this.cache,o=n.length,a=Sn(t,o);nt(i,a)||(e.uniform1iv(this.addr,a),it(i,a));for(let d=0;d!==o;++d)t.setTexture2D(n[d]||Rr,a[d])}function zc(e,n,t){const i=this.cache,o=n.length,a=Sn(t,o);nt(i,a)||(e.uniform1iv(this.addr,a),it(i,a));for(let d=0;d!==o;++d)t.setTexture3D(n[d]||Cr,a[d])}function Wc(e,n,t){const i=this.cache,o=n.length,a=Sn(t,o);nt(i,a)||(e.uniform1iv(this.addr,a),it(i,a));for(let d=0;d!==o;++d)t.setTextureCube(n[d]||Pr,a[d])}function Xc(e,n,t){const i=this.cache,o=n.length,a=Sn(t,o);nt(i,a)||(e.uniform1iv(this.addr,a),it(i,a));for(let d=0;d!==o;++d)t.setTexture2DArray(n[d]||br,a[d])}function Yc(e){switch(e){case 5126:return Cc;case 35664:return Pc;case 35665:return Uc;case 35666:return Lc;case 35674:return Dc;case 35675:return wc;case 35676:return yc;case 5124:case 35670:return Ic;case 35667:case 35671:return Nc;case 35668:case 35672:return Oc;case 35669:case 35673:return Fc;case 5125:return Bc;case 36294:return Gc;case 36295:return Hc;case 36296:return Vc;case 35678:case 36198:case 36298:case 36306:case 35682:return kc;case 35679:case 36299:case 36307:return zc;case 35680:case 36300:case 36308:case 36293:return Wc;case 36289:case 36303:case 36311:case 36292:return Xc}}class qc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bc(t.type)}}class Kc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yc(t.type)}}class $c{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let a=0,d=o.length;a!==d;++a){const f=o[a];f.setValue(n,t[f.id],i)}}}const In=/(\w+)(\])?(\[|\.)?/g;function Zi(e,n){e.seq.push(n),e.map[n.id]=n}function Zc(e,n,t){const i=e.name,o=i.length;for(In.lastIndex=0;;){const a=In.exec(i),d=In.lastIndex;let f=a[1];const v=a[2]==="]",E=a[3];if(v&&(f=f|0),E===void 0||E==="["&&d+2===o){Zi(t,E===void 0?new qc(f,e,n):new Kc(f,e,n));break}else{let T=t.map[f];T===void 0&&(T=new $c(f),Zi(t,T)),t=T}}}class pn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=n.getActiveUniform(t,o),d=n.getUniformLocation(t,a.name);Zc(a,d,this)}}setValue(n,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let a=0,d=t.length;a!==d;++a){const f=t[a],v=i[f.id];v.needsUpdate!==!1&&f.setValue(n,v.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,a=n.length;o!==a;++o){const d=n[o];d.id in t&&i.push(d)}return i}}function Qi(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Qc=37297;let Jc=0;function jc(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let d=o;d<a;d++){const f=d+1;i.push(`${f===n?">":" "} ${f}: ${t[d]}`)}return i.join(`
`)}const Ji=new Ge;function ef(e){tt._getMatrix(Ji,tt.workingColorSpace,e);const n=`mat3( ${Ji.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(e)){case xr:return[n,"LinearTransferOETF"];case Ye:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ji(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=e.getShaderInfoLog(n).trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const d=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+jc(e.getShaderSource(n),d)}else return o}function tf(e,n){const t=ef(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nf(e,n){let t;switch(n){case ja:t="Linear";break;case Ja:t="Reinhard";break;case Qa:t="Cineon";break;case Za:t="ACESFilmic";break;case $a:t="AgX";break;case Ka:t="Neutral";break;case qa:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fn=new De;function rf(){tt.getLuminanceCoefficients(fn);const e=fn.x.toFixed(4),n=fn.y.toFixed(4),t=fn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function af(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zt).join(`
`)}function of(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function sf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=e.getActiveAttrib(n,o),d=a.name;let f=1;a.type===e.FLOAT_MAT2&&(f=2),a.type===e.FLOAT_MAT3&&(f=3),a.type===e.FLOAT_MAT4&&(f=4),t[d]={type:a.type,location:e.getAttribLocation(n,d),locationSize:f}}return t}function Zt(e){return e!==""}function er(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function tr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const lf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xn(e){return e.replace(lf,ff)}const cf=new Map;function ff(e,n){let t=Pe[n];if(t===void 0){const i=cf.get(n);if(i!==void 0)t=Pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Xn(t)}const uf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nr(e){return e.replace(uf,df)}function df(e,n,t,i){let o="";for(let a=parseInt(n);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function ir(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function pf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ur?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ya?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Mt&&(n="SHADOWMAP_TYPE_VSM"),n}function hf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case nn:case Wt:n="ENVMAP_TYPE_CUBE";break;case En:n="ENVMAP_TYPE_CUBE_UV";break}return n}function mf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Wt:n="ENVMAP_MODE_REFRACTION";break}return n}function _f(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ao:n="ENVMAP_BLENDING_MULTIPLY";break;case ro:n="ENVMAP_BLENDING_MIX";break;case io:n="ENVMAP_BLENDING_ADD";break}return n}function gf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vf(e,n,t,i){const o=e.getContext(),a=t.defines;let d=t.vertexShader,f=t.fragmentShader;const v=pf(t),E=hf(t),_=mf(t),T=_f(t),m=gf(t),S=af(t),U=of(a),P=o.createProgram();let c,r,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(Zt).join(`
`),c.length>0&&(c+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(Zt).join(`
`),r.length>0&&(r+=`
`)):(c=[ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zt).join(`
`),r=[ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.envMap?"#define "+_:"",t.envMap?"#define "+T:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rt?"#define TONE_MAPPING":"",t.toneMapping!==Rt?Pe.tonemapping_pars_fragment:"",t.toneMapping!==Rt?nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,tf("linearToOutputTexel",t.outputColorSpace),rf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zt).join(`
`)),d=Xn(d),d=er(d,t),d=tr(d,t),f=Xn(f),f=er(f,t),f=tr(f,t),d=nr(d),f=nr(f),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,c=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,r=["#define varying in",t.glslVersion===Ni?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ni?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const b=I+c+d,M=I+r+f,H=Qi(o,o.VERTEX_SHADER,b),D=Qi(o,o.FRAGMENT_SHADER,M);o.attachShader(P,H),o.attachShader(P,D),t.index0AttributeName!==void 0?o.bindAttribLocation(P,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(P,0,"position"),o.linkProgram(P);function N(C){if(e.debug.checkShaderErrors){const q=o.getProgramInfoLog(P).trim(),V=o.getShaderInfoLog(H).trim(),Y=o.getShaderInfoLog(D).trim();let Q=!0,z=!0;if(o.getProgramParameter(P,o.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,P,H,D);else{const j=ji(o,H,"vertex"),F=ji(o,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(P,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+j+`
`+F)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||Y==="")&&(z=!1);z&&(C.diagnostics={runnable:Q,programLog:q,vertexShader:{log:V,prefix:c},fragmentShader:{log:Y,prefix:r}})}o.deleteShader(H),o.deleteShader(D),B=new pn(o,P),h=sf(o,P)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let h;this.getAttributes=function(){return h===void 0&&N(this),h};let u=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=o.getProgramParameter(P,Qc)),u},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jc++,this.cacheKey=n,this.usedTimes=1,this.program=P,this.vertexShader=H,this.fragmentShader=D,this}let Ef=0;class Sf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(a)===!1&&(d.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Mf(n),t.set(n,i)),i}}class Mf{constructor(n){this.id=Ef++,this.code=n,this.usedTimes=0}}function Tf(e,n,t,i,o,a,d){const f=new Xa,v=new Sf,E=new Set,_=[],T=o.logarithmicDepthBuffer,m=o.vertexTextures;let S=o.precision;const U={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(h){return E.add(h),h===0?"uv":`uv${h}`}function c(h,u,C,q,V){const Y=q.fog,Q=V.geometry,z=h.isMeshStandardMaterial?q.environment:null,j=(h.isMeshStandardMaterial?t:n).get(h.envMap||z),F=j&&j.mapping===En?j.image.height:null,me=U[h.type];h.precision!==null&&(S=o.getMaxPrecision(h.precision),S!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",S,"instead."));const Me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ue=Me!==void 0?Me.length:0;let He=0;Q.morphAttributes.position!==void 0&&(He=1),Q.morphAttributes.normal!==void 0&&(He=2),Q.morphAttributes.color!==void 0&&(He=3);let Ze,k,J,de;if(me){const ze=Et[me];Ze=ze.vertexShader,k=ze.fragmentShader}else Ze=h.vertexShader,k=h.fragmentShader,v.update(h),J=v.getVertexShaderID(h),de=v.getFragmentShaderID(h);const ie=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,Le=V.isBatchedMesh===!0,$e=!!h.map,Ne=!!h.matcap,je=!!j,g=!!h.aoMap,dt=!!h.lightMap,we=!!h.bumpMap,ye=!!h.normalMap,_e=!!h.displacementMap,Xe=!!h.emissiveMap,he=!!h.metalnessMap,p=!!h.roughnessMap,s=h.anisotropy>0,L=h.clearcoat>0,W=h.dispersion>0,K=h.iridescence>0,G=h.sheen>0,pe=h.transmission>0,re=s&&!!h.anisotropyMap,le=L&&!!h.clearcoatMap,Oe=L&&!!h.clearcoatNormalMap,Z=L&&!!h.clearcoatRoughnessMap,ce=K&&!!h.iridescenceMap,Ee=K&&!!h.iridescenceThicknessMap,Te=G&&!!h.sheenColorMap,fe=G&&!!h.sheenRoughnessMap,Ie=!!h.specularMap,Ce=!!h.specularColorMap,We=!!h.specularIntensityMap,x=pe&&!!h.transmissionMap,te=pe&&!!h.thicknessMap,O=!!h.gradientMap,X=!!h.alphaMap,oe=h.alphaTest>0,ae=!!h.alphaHash,be=!!h.extensions;let Qe=Rt;h.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Qe=e.toneMapping);const at={shaderID:me,shaderType:h.type,shaderName:h.name,vertexShader:Ze,fragmentShader:k,defines:h.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:S,batching:Le,batchingColor:Le&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:vn,alphaToCoverage:!!h.alphaToCoverage,map:$e,matcap:Ne,envMap:je,envMapMode:je&&j.mapping,envMapCubeUVHeight:F,aoMap:g,lightMap:dt,bumpMap:we,normalMap:ye,displacementMap:m&&_e,emissiveMap:Xe,normalMapObjectSpace:ye&&h.normalMapType===Ga,normalMapTangentSpace:ye&&h.normalMapType===Ba,metalnessMap:he,roughnessMap:p,anisotropy:s,anisotropyMap:re,clearcoat:L,clearcoatMap:le,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Z,dispersion:W,iridescence:K,iridescenceMap:ce,iridescenceThicknessMap:Ee,sheen:G,sheenColorMap:Te,sheenRoughnessMap:fe,specularMap:Ie,specularColorMap:Ce,specularIntensityMap:We,transmission:pe,transmissionMap:x,thicknessMap:te,gradientMap:O,opaque:h.transparent===!1&&h.blending===dn&&h.alphaToCoverage===!1,alphaMap:X,alphaTest:oe,alphaHash:ae,combine:h.combine,mapUv:$e&&P(h.map.channel),aoMapUv:g&&P(h.aoMap.channel),lightMapUv:dt&&P(h.lightMap.channel),bumpMapUv:we&&P(h.bumpMap.channel),normalMapUv:ye&&P(h.normalMap.channel),displacementMapUv:_e&&P(h.displacementMap.channel),emissiveMapUv:Xe&&P(h.emissiveMap.channel),metalnessMapUv:he&&P(h.metalnessMap.channel),roughnessMapUv:p&&P(h.roughnessMap.channel),anisotropyMapUv:re&&P(h.anisotropyMap.channel),clearcoatMapUv:le&&P(h.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&P(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&P(h.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&P(h.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&P(h.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&P(h.sheenColorMap.channel),sheenRoughnessMapUv:fe&&P(h.sheenRoughnessMap.channel),specularMapUv:Ie&&P(h.specularMap.channel),specularColorMapUv:Ce&&P(h.specularColorMap.channel),specularIntensityMapUv:We&&P(h.specularIntensityMap.channel),transmissionMapUv:x&&P(h.transmissionMap.channel),thicknessMapUv:te&&P(h.thicknessMap.channel),alphaMapUv:X&&P(h.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ye||s),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&($e||X),fog:!!Y,useFog:h.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:h.flatShading===!0,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:T,reverseDepthBuffer:Se,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:He,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qe,decodeVideoTexture:$e&&h.map.isVideoTexture===!0&&tt.getTransfer(h.map.colorSpace)===Ye,decodeVideoTextureEmissive:Xe&&h.emissiveMap.isVideoTexture===!0&&tt.getTransfer(h.emissiveMap.colorSpace)===Ye,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Tt,flipSided:h.side===_t,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:be&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&h.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return at.vertexUv1s=E.has(1),at.vertexUv2s=E.has(2),at.vertexUv3s=E.has(3),E.clear(),at}function r(h){const u=[];if(h.shaderID?u.push(h.shaderID):(u.push(h.customVertexShaderID),u.push(h.customFragmentShaderID)),h.defines!==void 0)for(const C in h.defines)u.push(C),u.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(I(u,h),b(u,h),u.push(e.outputColorSpace)),u.push(h.customProgramCacheKey),u.join()}function I(h,u){h.push(u.precision),h.push(u.outputColorSpace),h.push(u.envMapMode),h.push(u.envMapCubeUVHeight),h.push(u.mapUv),h.push(u.alphaMapUv),h.push(u.lightMapUv),h.push(u.aoMapUv),h.push(u.bumpMapUv),h.push(u.normalMapUv),h.push(u.displacementMapUv),h.push(u.emissiveMapUv),h.push(u.metalnessMapUv),h.push(u.roughnessMapUv),h.push(u.anisotropyMapUv),h.push(u.clearcoatMapUv),h.push(u.clearcoatNormalMapUv),h.push(u.clearcoatRoughnessMapUv),h.push(u.iridescenceMapUv),h.push(u.iridescenceThicknessMapUv),h.push(u.sheenColorMapUv),h.push(u.sheenRoughnessMapUv),h.push(u.specularMapUv),h.push(u.specularColorMapUv),h.push(u.specularIntensityMapUv),h.push(u.transmissionMapUv),h.push(u.thicknessMapUv),h.push(u.combine),h.push(u.fogExp2),h.push(u.sizeAttenuation),h.push(u.morphTargetsCount),h.push(u.morphAttributeCount),h.push(u.numDirLights),h.push(u.numPointLights),h.push(u.numSpotLights),h.push(u.numSpotLightMaps),h.push(u.numHemiLights),h.push(u.numRectAreaLights),h.push(u.numDirLightShadows),h.push(u.numPointLightShadows),h.push(u.numSpotLightShadows),h.push(u.numSpotLightShadowsWithMaps),h.push(u.numLightProbes),h.push(u.shadowMapType),h.push(u.toneMapping),h.push(u.numClippingPlanes),h.push(u.numClipIntersection),h.push(u.depthPacking)}function b(h,u){f.disableAll(),u.supportsVertexTextures&&f.enable(0),u.instancing&&f.enable(1),u.instancingColor&&f.enable(2),u.instancingMorph&&f.enable(3),u.matcap&&f.enable(4),u.envMap&&f.enable(5),u.normalMapObjectSpace&&f.enable(6),u.normalMapTangentSpace&&f.enable(7),u.clearcoat&&f.enable(8),u.iridescence&&f.enable(9),u.alphaTest&&f.enable(10),u.vertexColors&&f.enable(11),u.vertexAlphas&&f.enable(12),u.vertexUv1s&&f.enable(13),u.vertexUv2s&&f.enable(14),u.vertexUv3s&&f.enable(15),u.vertexTangents&&f.enable(16),u.anisotropy&&f.enable(17),u.alphaHash&&f.enable(18),u.batching&&f.enable(19),u.dispersion&&f.enable(20),u.batchingColor&&f.enable(21),h.push(f.mask),f.disableAll(),u.fog&&f.enable(0),u.useFog&&f.enable(1),u.flatShading&&f.enable(2),u.logarithmicDepthBuffer&&f.enable(3),u.reverseDepthBuffer&&f.enable(4),u.skinning&&f.enable(5),u.morphTargets&&f.enable(6),u.morphNormals&&f.enable(7),u.morphColors&&f.enable(8),u.premultipliedAlpha&&f.enable(9),u.shadowMapEnabled&&f.enable(10),u.doubleSided&&f.enable(11),u.flipSided&&f.enable(12),u.useDepthPacking&&f.enable(13),u.dithering&&f.enable(14),u.transmission&&f.enable(15),u.sheen&&f.enable(16),u.opaque&&f.enable(17),u.pointsUvs&&f.enable(18),u.decodeVideoTexture&&f.enable(19),u.decodeVideoTextureEmissive&&f.enable(20),u.alphaToCoverage&&f.enable(21),h.push(f.mask)}function M(h){const u=U[h.type];let C;if(u){const q=Et[u];C=Fa.clone(q.uniforms)}else C=h.uniforms;return C}function H(h,u){let C;for(let q=0,V=_.length;q<V;q++){const Y=_[q];if(Y.cacheKey===u){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new vf(e,u,h,a),_.push(C)),C}function D(h){if(--h.usedTimes===0){const u=_.indexOf(h);_[u]=_[_.length-1],_.pop(),h.destroy()}}function N(h){v.remove(h)}function B(){v.dispose()}return{getParameters:c,getProgramCacheKey:r,getUniforms:M,acquireProgram:H,releaseProgram:D,releaseShaderCache:N,programs:_,dispose:B}}function xf(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let f=e.get(d);return f===void 0&&(f={},e.set(d,f)),f}function i(d){e.delete(d)}function o(d,f,v){e.get(d)[f]=v}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:a}}function Af(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function rr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ar(){const e=[];let n=0;const t=[],i=[],o=[];function a(){n=0,t.length=0,i.length=0,o.length=0}function d(T,m,S,U,P,c){let r=e[n];return r===void 0?(r={id:T.id,object:T,geometry:m,material:S,groupOrder:U,renderOrder:T.renderOrder,z:P,group:c},e[n]=r):(r.id=T.id,r.object=T,r.geometry=m,r.material=S,r.groupOrder=U,r.renderOrder=T.renderOrder,r.z=P,r.group=c),n++,r}function f(T,m,S,U,P,c){const r=d(T,m,S,U,P,c);S.transmission>0?i.push(r):S.transparent===!0?o.push(r):t.push(r)}function v(T,m,S,U,P,c){const r=d(T,m,S,U,P,c);S.transmission>0?i.unshift(r):S.transparent===!0?o.unshift(r):t.unshift(r)}function E(T,m){t.length>1&&t.sort(T||Af),i.length>1&&i.sort(m||rr),o.length>1&&o.sort(m||rr)}function _(){for(let T=n,m=e.length;T<m;T++){const S=e[T];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:f,unshift:v,finish:_,sort:E}}function Rf(){let e=new WeakMap;function n(i,o){const a=e.get(i);let d;return a===void 0?(d=new ar,e.set(i,[d])):o>=a.length?(d=new ar,a.push(d)):d=a[o],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function bf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new De,color:new Ke};break;case"SpotLight":t={position:new De,direction:new De,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new De,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new De,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new De,halfWidth:new De,halfHeight:new De};break}return e[n.id]=t,t}}}function Cf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Pf=0;function Uf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Lf(e){const n=new bf,t=Cf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)i.probe.push(new De);const o=new De,a=new kt,d=new kt;function f(E){let _=0,T=0,m=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let S=0,U=0,P=0,c=0,r=0,I=0,b=0,M=0,H=0,D=0,N=0;E.sort(Uf);for(let h=0,u=E.length;h<u;h++){const C=E[h],q=C.color,V=C.intensity,Y=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)_+=q.r*V,T+=q.g*V,m+=q.b*V;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],V);N++}else if(C.isDirectionalLight){const z=n.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.directionalShadow[S]=F,i.directionalShadowMap[S]=Q,i.directionalShadowMatrix[S]=C.shadow.matrix,I++}i.directional[S]=z,S++}else if(C.isSpotLight){const z=n.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(q).multiplyScalar(V),z.distance=Y,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[P]=z;const j=C.shadow;if(C.map&&(i.spotLightMap[H]=C.map,H++,j.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[P]=j.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.spotShadow[P]=F,i.spotShadowMap[P]=Q,M++}P++}else if(C.isRectAreaLight){const z=n.get(C);z.color.copy(q).multiplyScalar(V),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[c]=z,c++}else if(C.isPointLight){const z=n.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const j=C.shadow,F=t.get(C);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,i.pointShadow[U]=F,i.pointShadowMap[U]=Q,i.pointShadowMatrix[U]=C.shadow.matrix,b++}i.point[U]=z,U++}else if(C.isHemisphereLight){const z=n.get(C);z.skyColor.copy(C.color).multiplyScalar(V),z.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[r]=z,r++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=T,i.ambient[2]=m;const B=i.hash;(B.directionalLength!==S||B.pointLength!==U||B.spotLength!==P||B.rectAreaLength!==c||B.hemiLength!==r||B.numDirectionalShadows!==I||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==H||B.numLightProbes!==N)&&(i.directional.length=S,i.spot.length=P,i.rectArea.length=c,i.point.length=U,i.hemi.length=r,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+H-D,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,B.directionalLength=S,B.pointLength=U,B.spotLength=P,B.rectAreaLength=c,B.hemiLength=r,B.numDirectionalShadows=I,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=H,B.numLightProbes=N,i.version=Pf++)}function v(E,_){let T=0,m=0,S=0,U=0,P=0;const c=_.matrixWorldInverse;for(let r=0,I=E.length;r<I;r++){const b=E[r];if(b.isDirectionalLight){const M=i.directional[T];M.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(c),T++}else if(b.isSpotLight){const M=i.spot[S];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(c),M.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(c),S++}else if(b.isRectAreaLight){const M=i.rectArea[U];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(c),d.identity(),a.copy(b.matrixWorld),a.premultiply(c),d.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(d),M.halfHeight.applyMatrix4(d),U++}else if(b.isPointLight){const M=i.point[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(c),m++}else if(b.isHemisphereLight){const M=i.hemi[P];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(c),P++}}}return{setup:f,setupView:v,state:i}}function or(e){const n=new Lf(e),t=[],i=[];function o(_){E.camera=_,t.length=0,i.length=0}function a(_){t.push(_)}function d(_){i.push(_)}function f(){n.setup(t)}function v(_){n.setupView(t,_)}const E={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:E,setupLights:f,setupLightsView:v,pushLight:a,pushShadow:d}}function Df(e){let n=new WeakMap;function t(o,a=0){const d=n.get(o);let f;return d===void 0?(f=new or(e),n.set(o,[f])):a>=d.length?(f=new or(e),d.push(f)):f=d[a],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const wf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yf=`uniform sampler2D shadow_pass;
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
}`;function If(e,n,t){let i=new lr;const o=new ft,a=new ft,d=new ct,f=new Sa({depthPacking:Ma}),v=new Ta,E={},_=t.maxTextureSize,T={[jt]:_t,[_t]:jt,[Tt]:Tt},m=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:wf,fragmentShader:yf}),S=m.clone();S.defines.HORIZONTAL_PASS=1;const U=new qn;U.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new At(U,m),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let r=this.type;this.render=function(D,N,B){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||D.length===0)return;const h=e.getRenderTarget(),u=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),q=e.state;q.setBlending(yt),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=r!==Mt&&this.type===Mt,Y=r===Mt&&this.type!==Mt;for(let Q=0,z=D.length;Q<z;Q++){const j=D[Q],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const me=F.getFrameExtents();if(o.multiply(me),a.copy(F.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(a.x=Math.floor(_/me.x),o.x=a.x*me.x,F.mapSize.x=a.x),o.y>_&&(a.y=Math.floor(_/me.y),o.y=a.y*me.y,F.mapSize.y=a.y)),F.map===null||V===!0||Y===!0){const Ue=this.type!==Mt?{minFilter:Qt,magFilter:Qt}:{};F.map!==null&&F.map.dispose(),F.map=new zt(o.x,o.y,Ue),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const Me=F.getViewportCount();for(let Ue=0;Ue<Me;Ue++){const He=F.getViewport(Ue);d.set(a.x*He.x,a.y*He.y,a.x*He.z,a.y*He.w),q.viewport(d),F.updateMatrices(j,Ue),i=F.getFrustum(),M(N,B,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===Mt&&I(F,B),F.needsUpdate=!1}r=this.type,c.needsUpdate=!1,e.setRenderTarget(h,u,C)};function I(D,N){const B=n.update(P);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,S.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,S.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new zt(o.x,o.y)),m.uniforms.shadow_pass.value=D.map.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,e.setRenderTarget(D.mapPass),e.clear(),e.renderBufferDirect(N,null,B,m,P,null),S.uniforms.shadow_pass.value=D.mapPass.texture,S.uniforms.resolution.value=D.mapSize,S.uniforms.radius.value=D.radius,e.setRenderTarget(D.map),e.clear(),e.renderBufferDirect(N,null,B,S,P,null)}function b(D,N,B,h){let u=null;const C=B.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(C!==void 0)u=C;else if(u=B.isPointLight===!0?v:f,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const q=u.uuid,V=N.uuid;let Y=E[q];Y===void 0&&(Y={},E[q]=Y);let Q=Y[V];Q===void 0&&(Q=u.clone(),Y[V]=Q,N.addEventListener("dispose",H)),u=Q}if(u.visible=N.visible,u.wireframe=N.wireframe,h===Mt?u.side=N.shadowSide!==null?N.shadowSide:N.side:u.side=N.shadowSide!==null?N.shadowSide:T[N.side],u.alphaMap=N.alphaMap,u.alphaTest=N.alphaTest,u.map=N.map,u.clipShadows=N.clipShadows,u.clippingPlanes=N.clippingPlanes,u.clipIntersection=N.clipIntersection,u.displacementMap=N.displacementMap,u.displacementScale=N.displacementScale,u.displacementBias=N.displacementBias,u.wireframeLinewidth=N.wireframeLinewidth,u.linewidth=N.linewidth,B.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const q=e.properties.get(u);q.light=B}return u}function M(D,N,B,h,u){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&u===Mt)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,D.matrixWorld);const V=n.update(D),Y=D.material;if(Array.isArray(Y)){const Q=V.groups;for(let z=0,j=Q.length;z<j;z++){const F=Q[z],me=Y[F.materialIndex];if(me&&me.visible){const Me=b(D,me,h,u);D.onBeforeShadow(e,D,N,B,V,Me,F),e.renderBufferDirect(B,null,V,Me,D,F),D.onAfterShadow(e,D,N,B,V,Me,F)}}}else if(Y.visible){const Q=b(D,Y,h,u);D.onBeforeShadow(e,D,N,B,V,Q,null),e.renderBufferDirect(B,null,V,Q,D,null),D.onAfterShadow(e,D,N,B,V,Q,null)}}const q=D.children;for(let V=0,Y=q.length;V<Y;V++)M(q[V],N,B,h,u)}function H(D){D.target.removeEventListener("dispose",H);for(const B in E){const h=E[B],u=D.target.uuid;u in h&&(h[u].dispose(),delete h[u])}}}const Nf={[kn]:Vn,[Hn]:Fn,[Gn]:On,[mn]:Bn,[Vn]:kn,[Fn]:Hn,[On]:Gn,[Bn]:mn};function Of(e,n){function t(){let x=!1;const te=new ct;let O=null;const X=new ct(0,0,0,0);return{setMask:function(oe){O!==oe&&!x&&(e.colorMask(oe,oe,oe,oe),O=oe)},setLocked:function(oe){x=oe},setClear:function(oe,ae,be,Qe,at){at===!0&&(oe*=Qe,ae*=Qe,be*=Qe),te.set(oe,ae,be,Qe),X.equals(te)===!1&&(e.clearColor(oe,ae,be,Qe),X.copy(te))},reset:function(){x=!1,O=null,X.set(-1,0,0,0)}}}function i(){let x=!1,te=!1,O=null,X=null,oe=null;return{setReversed:function(ae){if(te!==ae){const be=n.get("EXT_clip_control");te?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT);const Qe=oe;oe=null,this.setClear(Qe)}te=ae},getReversed:function(){return te},setTest:function(ae){ae?ie(e.DEPTH_TEST):Se(e.DEPTH_TEST)},setMask:function(ae){O!==ae&&!x&&(e.depthMask(ae),O=ae)},setFunc:function(ae){if(te&&(ae=Nf[ae]),X!==ae){switch(ae){case kn:e.depthFunc(e.NEVER);break;case Vn:e.depthFunc(e.ALWAYS);break;case Hn:e.depthFunc(e.LESS);break;case mn:e.depthFunc(e.LEQUAL);break;case Gn:e.depthFunc(e.EQUAL);break;case Bn:e.depthFunc(e.GEQUAL);break;case Fn:e.depthFunc(e.GREATER);break;case On:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=ae}},setLocked:function(ae){x=ae},setClear:function(ae){oe!==ae&&(te&&(ae=1-ae),e.clearDepth(ae),oe=ae)},reset:function(){x=!1,O=null,X=null,oe=null,te=!1}}}function o(){let x=!1,te=null,O=null,X=null,oe=null,ae=null,be=null,Qe=null,at=null;return{setTest:function(ze){x||(ze?ie(e.STENCIL_TEST):Se(e.STENCIL_TEST))},setMask:function(ze){te!==ze&&!x&&(e.stencilMask(ze),te=ze)},setFunc:function(ze,gt,St){(O!==ze||X!==gt||oe!==St)&&(e.stencilFunc(ze,gt,St),O=ze,X=gt,oe=St)},setOp:function(ze,gt,St){(ae!==ze||be!==gt||Qe!==St)&&(e.stencilOp(ze,gt,St),ae=ze,be=gt,Qe=St)},setLocked:function(ze){x=ze},setClear:function(ze){at!==ze&&(e.clearStencil(ze),at=ze)},reset:function(){x=!1,te=null,O=null,X=null,oe=null,ae=null,be=null,Qe=null,at=null}}}const a=new t,d=new i,f=new o,v=new WeakMap,E=new WeakMap;let _={},T={},m=new WeakMap,S=[],U=null,P=!1,c=null,r=null,I=null,b=null,M=null,H=null,D=null,N=new Ke(0,0,0),B=0,h=!1,u=null,C=null,q=null,V=null,Y=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=j>=2);let me=null,Me={};const Ue=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),Ze=new ct().fromArray(Ue),k=new ct().fromArray(He);function J(x,te,O,X){const oe=new Uint8Array(4),ae=e.createTexture();e.bindTexture(x,ae),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<O;be++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,oe):e.texImage2D(te+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return ae}const de={};de[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),d.setClear(1),f.setClear(0),ie(e.DEPTH_TEST),d.setFunc(mn),we(!1),ye(Ui),ie(e.CULL_FACE),g(yt);function ie(x){_[x]!==!0&&(e.enable(x),_[x]=!0)}function Se(x){_[x]!==!1&&(e.disable(x),_[x]=!1)}function Ae(x,te){return T[x]!==te?(e.bindFramebuffer(x,te),T[x]=te,x===e.DRAW_FRAMEBUFFER&&(T[e.FRAMEBUFFER]=te),x===e.FRAMEBUFFER&&(T[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Le(x,te){let O=S,X=!1;if(x){O=m.get(te),O===void 0&&(O=[],m.set(te,O));const oe=x.textures;if(O.length!==oe.length||O[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,be=oe.length;ae<be;ae++)O[ae]=e.COLOR_ATTACHMENT0+ae;O.length=oe.length,X=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,X=!0);X&&e.drawBuffers(O)}function $e(x){return U!==x?(e.useProgram(x),U=x,!0):!1}const Ne={[qt]:e.FUNC_ADD,[Yr]:e.FUNC_SUBTRACT,[Xr]:e.FUNC_REVERSE_SUBTRACT};Ne[oo]=e.MIN,Ne[so]=e.MAX;const je={[sa]:e.ZERO,[oa]:e.ONE,[aa]:e.SRC_COLOR,[ra]:e.SRC_ALPHA,[ia]:e.SRC_ALPHA_SATURATE,[na]:e.DST_COLOR,[ta]:e.DST_ALPHA,[ea]:e.ONE_MINUS_SRC_COLOR,[jr]:e.ONE_MINUS_SRC_ALPHA,[Jr]:e.ONE_MINUS_DST_COLOR,[Qr]:e.ONE_MINUS_DST_ALPHA,[Zr]:e.CONSTANT_COLOR,[$r]:e.ONE_MINUS_CONSTANT_COLOR,[Kr]:e.CONSTANT_ALPHA,[qr]:e.ONE_MINUS_CONSTANT_ALPHA};function g(x,te,O,X,oe,ae,be,Qe,at,ze){if(x===yt){P===!0&&(Se(e.BLEND),P=!1);return}if(P===!1&&(ie(e.BLEND),P=!0),x!==Na){if(x!==c||ze!==h){if((r!==qt||M!==qt)&&(e.blendEquation(e.FUNC_ADD),r=qt,M=qt),ze)switch(x){case dn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case wi:e.blendFunc(e.ONE,e.ONE);break;case Di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Li:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case wi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Li:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}I=null,b=null,H=null,D=null,N.set(0,0,0),B=0,c=x,h=ze}return}oe=oe||te,ae=ae||O,be=be||X,(te!==r||oe!==M)&&(e.blendEquationSeparate(Ne[te],Ne[oe]),r=te,M=oe),(O!==I||X!==b||ae!==H||be!==D)&&(e.blendFuncSeparate(je[O],je[X],je[ae],je[be]),I=O,b=X,H=ae,D=be),(Qe.equals(N)===!1||at!==B)&&(e.blendColor(Qe.r,Qe.g,Qe.b,at),N.copy(Qe),B=at),c=x,h=!1}function dt(x,te){x.side===Tt?Se(e.CULL_FACE):ie(e.CULL_FACE);let O=x.side===_t;te&&(O=!O),we(O),x.blending===dn&&x.transparent===!1?g(yt):g(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),d.setFunc(x.depthFunc),d.setTest(x.depthTest),d.setMask(x.depthWrite),a.setMask(x.colorWrite);const X=x.stencilWrite;f.setTest(X),X&&(f.setMask(x.stencilWriteMask),f.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),f.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),Xe(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(x){u!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),u=x)}function ye(x){x!==ya?(ie(e.CULL_FACE),x!==C&&(x===Ui?e.cullFace(e.BACK):x===Ia?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Se(e.CULL_FACE),C=x}function _e(x){x!==q&&(z&&e.lineWidth(x),q=x)}function Xe(x,te,O){x?(ie(e.POLYGON_OFFSET_FILL),(V!==te||Y!==O)&&(e.polygonOffset(te,O),V=te,Y=O)):Se(e.POLYGON_OFFSET_FILL)}function he(x){x?ie(e.SCISSOR_TEST):Se(e.SCISSOR_TEST)}function p(x){x===void 0&&(x=e.TEXTURE0+Q-1),me!==x&&(e.activeTexture(x),me=x)}function s(x,te,O){O===void 0&&(me===null?O=e.TEXTURE0+Q-1:O=me);let X=Me[O];X===void 0&&(X={type:void 0,texture:void 0},Me[O]=X),(X.type!==x||X.texture!==te)&&(me!==O&&(e.activeTexture(O),me=O),e.bindTexture(x,te||de[x]),X.type=x,X.texture=te)}function L(){const x=Me[me];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function W(){try{e.compressedTexImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function K(){try{e.compressedTexImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function G(){try{e.texSubImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function pe(){try{e.texSubImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function re(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function le(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Oe(){try{e.texStorage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Z(){try{e.texStorage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function ce(){try{e.texImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Ee(){try{e.texImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function Te(x){Ze.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),Ze.copy(x))}function fe(x){k.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),k.copy(x))}function Ie(x,te){let O=E.get(te);O===void 0&&(O=new WeakMap,E.set(te,O));let X=O.get(x);X===void 0&&(X=e.getUniformBlockIndex(te,x.name),O.set(x,X))}function Ce(x,te){const X=E.get(te).get(x);v.get(te)!==X&&(e.uniformBlockBinding(te,X,x.__bindingPointIndex),v.set(te,X))}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),_={},me=null,Me={},T={},m=new WeakMap,S=[],U=null,P=!1,c=null,r=null,I=null,b=null,M=null,H=null,D=null,N=new Ke(0,0,0),B=0,h=!1,u=null,C=null,q=null,V=null,Y=null,Ze.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),a.reset(),d.reset(),f.reset()}return{buffers:{color:a,depth:d,stencil:f},enable:ie,disable:Se,bindFramebuffer:Ae,drawBuffers:Le,useProgram:$e,setBlending:g,setMaterial:dt,setFlipSided:we,setCullFace:ye,setLineWidth:_e,setPolygonOffset:Xe,setScissorTest:he,activeTexture:p,bindTexture:s,unbindTexture:L,compressedTexImage2D:W,compressedTexImage3D:K,texImage2D:ce,texImage3D:Ee,updateUBOMapping:Ie,uniformBlockBinding:Ce,texStorage2D:Oe,texStorage3D:Z,texSubImage2D:G,texSubImage3D:pe,compressedTexSubImage2D:re,compressedTexSubImage3D:le,scissor:Te,viewport:fe,reset:We}}function Ff(e,n,t,i,o,a,d){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new ft,_=new WeakMap;let T;const m=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function U(p,s){return S?new OffscreenCanvas(p,s):no("canvas")}function P(p,s,L){let W=1;const K=he(p);if((K.width>L||K.height>L)&&(W=L/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const G=Math.floor(W*K.width),pe=Math.floor(W*K.height);T===void 0&&(T=U(G,pe));const re=s?U(G,pe):T;return re.width=G,re.height=pe,re.getContext("2d").drawImage(p,0,0,G,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+pe+")."),re}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),p;return p}function c(p){return p.generateMipmaps}function r(p){e.generateMipmap(p)}function I(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(p,s,L,W,K=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let G=s;if(s===e.RED&&(L===e.FLOAT&&(G=e.R32F),L===e.HALF_FLOAT&&(G=e.R16F),L===e.UNSIGNED_BYTE&&(G=e.R8)),s===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.R8UI),L===e.UNSIGNED_SHORT&&(G=e.R16UI),L===e.UNSIGNED_INT&&(G=e.R32UI),L===e.BYTE&&(G=e.R8I),L===e.SHORT&&(G=e.R16I),L===e.INT&&(G=e.R32I)),s===e.RG&&(L===e.FLOAT&&(G=e.RG32F),L===e.HALF_FLOAT&&(G=e.RG16F),L===e.UNSIGNED_BYTE&&(G=e.RG8)),s===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RG8UI),L===e.UNSIGNED_SHORT&&(G=e.RG16UI),L===e.UNSIGNED_INT&&(G=e.RG32UI),L===e.BYTE&&(G=e.RG8I),L===e.SHORT&&(G=e.RG16I),L===e.INT&&(G=e.RG32I)),s===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGB8UI),L===e.UNSIGNED_SHORT&&(G=e.RGB16UI),L===e.UNSIGNED_INT&&(G=e.RGB32UI),L===e.BYTE&&(G=e.RGB8I),L===e.SHORT&&(G=e.RGB16I),L===e.INT&&(G=e.RGB32I)),s===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),L===e.UNSIGNED_INT&&(G=e.RGBA32UI),L===e.BYTE&&(G=e.RGBA8I),L===e.SHORT&&(G=e.RGBA16I),L===e.INT&&(G=e.RGBA32I)),s===e.RGB&&L===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),s===e.RGBA){const pe=K?xr:tt.getTransfer(W);L===e.FLOAT&&(G=e.RGBA32F),L===e.HALF_FLOAT&&(G=e.RGBA16F),L===e.UNSIGNED_BYTE&&(G=pe===Ye?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function M(p,s){let L;return p?s===null||s===tn||s===en?L=e.DEPTH24_STENCIL8:s===wt?L=e.DEPTH32F_STENCIL8:s===_n&&(L=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===tn||s===en?L=e.DEPTH_COMPONENT24:s===wt?L=e.DEPTH_COMPONENT32F:s===_n&&(L=e.DEPTH_COMPONENT16),L}function H(p,s){return c(p)===!0||p.isFramebufferTexture&&p.minFilter!==Qt&&p.minFilter!==Ht?Math.log2(Math.max(s.width,s.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?s.mipmaps.length:1}function D(p){const s=p.target;s.removeEventListener("dispose",D),B(s),s.isVideoTexture&&_.delete(s)}function N(p){const s=p.target;s.removeEventListener("dispose",N),u(s)}function B(p){const s=i.get(p);if(s.__webglInit===void 0)return;const L=p.source,W=m.get(L);if(W){const K=W[s.__cacheKey];K.usedTimes--,K.usedTimes===0&&h(p),Object.keys(W).length===0&&m.delete(L)}i.remove(p)}function h(p){const s=i.get(p);e.deleteTexture(s.__webglTexture);const L=p.source,W=m.get(L);delete W[s.__cacheKey],d.memory.textures--}function u(p){const s=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(s.__webglFramebuffer[W]))for(let K=0;K<s.__webglFramebuffer[W].length;K++)e.deleteFramebuffer(s.__webglFramebuffer[W][K]);else e.deleteFramebuffer(s.__webglFramebuffer[W]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[W])}else{if(Array.isArray(s.__webglFramebuffer))for(let W=0;W<s.__webglFramebuffer.length;W++)e.deleteFramebuffer(s.__webglFramebuffer[W]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let W=0;W<s.__webglColorRenderbuffer.length;W++)s.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[W]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const L=p.textures;for(let W=0,K=L.length;W<K;W++){const G=i.get(L[W]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),d.memory.textures--),i.remove(L[W])}i.remove(p)}let C=0;function q(){C=0}function V(){const p=C;return p>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+o.maxTextures),C+=1,p}function Y(p){const s=[];return s.push(p.wrapS),s.push(p.wrapT),s.push(p.wrapR||0),s.push(p.magFilter),s.push(p.minFilter),s.push(p.anisotropy),s.push(p.internalFormat),s.push(p.format),s.push(p.type),s.push(p.generateMipmaps),s.push(p.premultiplyAlpha),s.push(p.flipY),s.push(p.unpackAlignment),s.push(p.colorSpace),s.join()}function Q(p,s){const L=i.get(p);if(p.isVideoTexture&&_e(p),p.isRenderTargetTexture===!1&&p.version>0&&L.__version!==p.version){const W=p.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(L,p,s);return}}t.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+s)}function z(p,s){const L=i.get(p);if(p.version>0&&L.__version!==p.version){k(L,p,s);return}t.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+s)}function j(p,s){const L=i.get(p);if(p.version>0&&L.__version!==p.version){k(L,p,s);return}t.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+s)}function F(p,s){const L=i.get(p);if(p.version>0&&L.__version!==p.version){J(L,p,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+s)}const me={[fa]:e.REPEAT,[ca]:e.CLAMP_TO_EDGE,[la]:e.MIRRORED_REPEAT},Me={[Qt]:e.NEAREST,[ua]:e.NEAREST_MIPMAP_NEAREST,[on]:e.NEAREST_MIPMAP_LINEAR,[Ht]:e.LINEAR,[xn]:e.LINEAR_MIPMAP_NEAREST,[$t]:e.LINEAR_MIPMAP_LINEAR},Ue={[va]:e.NEVER,[ga]:e.ALWAYS,[_a]:e.LESS,[fr]:e.LEQUAL,[ma]:e.EQUAL,[ha]:e.GEQUAL,[pa]:e.GREATER,[da]:e.NOTEQUAL};function He(p,s){if(s.type===wt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Ht||s.magFilter===xn||s.magFilter===on||s.magFilter===$t||s.minFilter===Ht||s.minFilter===xn||s.minFilter===on||s.minFilter===$t)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,me[s.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,me[s.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,me[s.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,Me[s.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,Me[s.minFilter]),s.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Ue[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Qt||s.minFilter!==on&&s.minFilter!==$t||s.type===wt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const L=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,o.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Ze(p,s){let L=!1;p.__webglInit===void 0&&(p.__webglInit=!0,s.addEventListener("dispose",D));const W=s.source;let K=m.get(W);K===void 0&&(K={},m.set(W,K));const G=Y(s);if(G!==p.__cacheKey){K[G]===void 0&&(K[G]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,L=!0),K[G].usedTimes++;const pe=K[p.__cacheKey];pe!==void 0&&(K[p.__cacheKey].usedTimes--,pe.usedTimes===0&&h(s)),p.__cacheKey=G,p.__webglTexture=K[G].texture}return L}function k(p,s,L){let W=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(W=e.TEXTURE_3D);const K=Ze(p,s),G=s.source;t.bindTexture(W,p.__webglTexture,e.TEXTURE0+L);const pe=i.get(G);if(G.version!==pe.__version||K===!0){t.activeTexture(e.TEXTURE0+L);const re=tt.getPrimaries(tt.workingColorSpace),le=s.colorSpace===Gt?null:tt.getPrimaries(s.colorSpace),Oe=s.colorSpace===Gt||re===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Z=P(s.image,!1,o.maxTextureSize);Z=Xe(s,Z);const ce=a.convert(s.format,s.colorSpace),Ee=a.convert(s.type);let Te=b(s.internalFormat,ce,Ee,s.colorSpace,s.isVideoTexture);He(W,s);let fe;const Ie=s.mipmaps,Ce=s.isVideoTexture!==!0,We=pe.__version===void 0||K===!0,x=G.dataReady,te=H(s,Z);if(s.isDepthTexture)Te=M(s.format===hn,s.type),We&&(Ce?t.texStorage2D(e.TEXTURE_2D,1,Te,Z.width,Z.height):t.texImage2D(e.TEXTURE_2D,0,Te,Z.width,Z.height,0,ce,Ee,null));else if(s.isDataTexture)if(Ie.length>0){Ce&&We&&t.texStorage2D(e.TEXTURE_2D,te,Te,Ie[0].width,Ie[0].height);for(let O=0,X=Ie.length;O<X;O++)fe=Ie[O],Ce?x&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,fe.width,fe.height,ce,Ee,fe.data):t.texImage2D(e.TEXTURE_2D,O,Te,fe.width,fe.height,0,ce,Ee,fe.data);s.generateMipmaps=!1}else Ce?(We&&t.texStorage2D(e.TEXTURE_2D,te,Te,Z.width,Z.height),x&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Z.width,Z.height,ce,Ee,Z.data)):t.texImage2D(e.TEXTURE_2D,0,Te,Z.width,Z.height,0,ce,Ee,Z.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){Ce&&We&&t.texStorage3D(e.TEXTURE_2D_ARRAY,te,Te,Ie[0].width,Ie[0].height,Z.depth);for(let O=0,X=Ie.length;O<X;O++)if(fe=Ie[O],s.format!==xt)if(ce!==null)if(Ce){if(x)if(s.layerUpdates.size>0){const oe=Ii(fe.width,fe.height,s.format,s.type);for(const ae of s.layerUpdates){const be=fe.data.subarray(ae*oe/fe.data.BYTES_PER_ELEMENT,(ae+1)*oe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,ae,fe.width,fe.height,1,ce,be)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,fe.width,fe.height,Z.depth,ce,fe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,O,Te,fe.width,fe.height,Z.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?x&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,fe.width,fe.height,Z.depth,ce,Ee,fe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,O,Te,fe.width,fe.height,Z.depth,0,ce,Ee,fe.data)}else{Ce&&We&&t.texStorage2D(e.TEXTURE_2D,te,Te,Ie[0].width,Ie[0].height);for(let O=0,X=Ie.length;O<X;O++)fe=Ie[O],s.format!==xt?ce!==null?Ce?x&&t.compressedTexSubImage2D(e.TEXTURE_2D,O,0,0,fe.width,fe.height,ce,fe.data):t.compressedTexImage2D(e.TEXTURE_2D,O,Te,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?x&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,fe.width,fe.height,ce,Ee,fe.data):t.texImage2D(e.TEXTURE_2D,O,Te,fe.width,fe.height,0,ce,Ee,fe.data)}else if(s.isDataArrayTexture)if(Ce){if(We&&t.texStorage3D(e.TEXTURE_2D_ARRAY,te,Te,Z.width,Z.height,Z.depth),x)if(s.layerUpdates.size>0){const O=Ii(Z.width,Z.height,s.format,s.type);for(const X of s.layerUpdates){const oe=Z.data.subarray(X*O/Z.data.BYTES_PER_ELEMENT,(X+1)*O/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,Z.width,Z.height,1,ce,Ee,oe)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ee,Z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,Z.width,Z.height,Z.depth,0,ce,Ee,Z.data);else if(s.isData3DTexture)Ce?(We&&t.texStorage3D(e.TEXTURE_3D,te,Te,Z.width,Z.height,Z.depth),x&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ee,Z.data)):t.texImage3D(e.TEXTURE_3D,0,Te,Z.width,Z.height,Z.depth,0,ce,Ee,Z.data);else if(s.isFramebufferTexture){if(We)if(Ce)t.texStorage2D(e.TEXTURE_2D,te,Te,Z.width,Z.height);else{let O=Z.width,X=Z.height;for(let oe=0;oe<te;oe++)t.texImage2D(e.TEXTURE_2D,oe,Te,O,X,0,ce,Ee,null),O>>=1,X>>=1}}else if(Ie.length>0){if(Ce&&We){const O=he(Ie[0]);t.texStorage2D(e.TEXTURE_2D,te,Te,O.width,O.height)}for(let O=0,X=Ie.length;O<X;O++)fe=Ie[O],Ce?x&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,ce,Ee,fe):t.texImage2D(e.TEXTURE_2D,O,Te,ce,Ee,fe);s.generateMipmaps=!1}else if(Ce){if(We){const O=he(Z);t.texStorage2D(e.TEXTURE_2D,te,Te,O.width,O.height)}x&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Ee,Z)}else t.texImage2D(e.TEXTURE_2D,0,Te,ce,Ee,Z);c(s)&&r(W),pe.__version=G.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function J(p,s,L){if(s.image.length!==6)return;const W=Ze(p,s),K=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+L);const G=i.get(K);if(K.version!==G.__version||W===!0){t.activeTexture(e.TEXTURE0+L);const pe=tt.getPrimaries(tt.workingColorSpace),re=s.colorSpace===Gt?null:tt.getPrimaries(s.colorSpace),le=s.colorSpace===Gt||pe===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Oe=s.isCompressedTexture||s.image[0].isCompressedTexture,Z=s.image[0]&&s.image[0].isDataTexture,ce=[];for(let X=0;X<6;X++)!Oe&&!Z?ce[X]=P(s.image[X],!0,o.maxCubemapSize):ce[X]=Z?s.image[X].image:s.image[X],ce[X]=Xe(s,ce[X]);const Ee=ce[0],Te=a.convert(s.format,s.colorSpace),fe=a.convert(s.type),Ie=b(s.internalFormat,Te,fe,s.colorSpace),Ce=s.isVideoTexture!==!0,We=G.__version===void 0||W===!0,x=K.dataReady;let te=H(s,Ee);He(e.TEXTURE_CUBE_MAP,s);let O;if(Oe){Ce&&We&&t.texStorage2D(e.TEXTURE_CUBE_MAP,te,Ie,Ee.width,Ee.height);for(let X=0;X<6;X++){O=ce[X].mipmaps;for(let oe=0;oe<O.length;oe++){const ae=O[oe];s.format!==xt?Te!==null?Ce?x&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ae.width,ae.height,Te,ae.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,Ie,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?x&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ae.width,ae.height,Te,fe,ae.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,Ie,ae.width,ae.height,0,Te,fe,ae.data)}}}else{if(O=s.mipmaps,Ce&&We){O.length>0&&te++;const X=he(ce[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,te,Ie,X.width,X.height)}for(let X=0;X<6;X++)if(Z){Ce?x&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ce[X].width,ce[X].height,Te,fe,ce[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ie,ce[X].width,ce[X].height,0,Te,fe,ce[X].data);for(let oe=0;oe<O.length;oe++){const be=O[oe].image[X].image;Ce?x&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,be.width,be.height,Te,fe,be.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,Ie,be.width,be.height,0,Te,fe,be.data)}}else{Ce?x&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Te,fe,ce[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ie,Te,fe,ce[X]);for(let oe=0;oe<O.length;oe++){const ae=O[oe];Ce?x&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,Te,fe,ae.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,Ie,Te,fe,ae.image[X])}}}c(s)&&r(e.TEXTURE_CUBE_MAP),G.__version=K.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function de(p,s,L,W,K,G){const pe=a.convert(L.format,L.colorSpace),re=a.convert(L.type),le=b(L.internalFormat,pe,re,L.colorSpace),Oe=i.get(s),Z=i.get(L);if(Z.__renderTarget=s,!Oe.__hasExternalTextures){const ce=Math.max(1,s.width>>G),Ee=Math.max(1,s.height>>G);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,G,le,ce,Ee,s.depth,0,pe,re,null):t.texImage2D(K,G,le,ce,Ee,0,pe,re,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),ye(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,K,Z.__webglTexture,0,we(s)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,K,Z.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(p,s,L){if(e.bindRenderbuffer(e.RENDERBUFFER,p),s.depthBuffer){const W=s.depthTexture,K=W&&W.isDepthTexture?W.type:null,G=M(s.stencilBuffer,K),pe=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=we(s);ye(s)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,G,s.width,s.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,G,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,G,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,p)}else{const W=s.textures;for(let K=0;K<W.length;K++){const G=W[K],pe=a.convert(G.format,G.colorSpace),re=a.convert(G.type),le=b(G.internalFormat,pe,re,G.colorSpace),Oe=we(s);L&&ye(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,le,s.width,s.height):ye(s)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,le,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,le,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(p,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(s.depthTexture);W.__renderTarget=s,(!W.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Q(s.depthTexture,0);const K=W.__webglTexture,G=we(s);if(s.depthTexture.format===Yn)ye(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(s.depthTexture.format===hn)ye(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ae(p){const s=i.get(p),L=p.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==p.depthTexture){const W=p.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),W){const K=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),s.__depthDisposeCallback=K}s.__boundDepthTexture=W}if(p.depthTexture&&!s.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Se(s.__webglFramebuffer,p)}else if(L){s.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[W]),s.__webglDepthbuffer[W]===void 0)s.__webglDepthbuffer[W]=e.createRenderbuffer(),ie(s.__webglDepthbuffer[W],p,!1);else{const K=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=s.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,G)}}else if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),ie(s.__webglDepthbuffer,p,!1);else{const W=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,W,e.RENDERBUFFER,K)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(p,s,L){const W=i.get(p);s!==void 0&&de(W.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&Ae(p)}function $e(p){const s=p.texture,L=i.get(p),W=i.get(s);p.addEventListener("dispose",N);const K=p.textures,G=p.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=s.version,d.memory.textures++),G){L.__webglFramebuffer=[];for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0){L.__webglFramebuffer[re]=[];for(let le=0;le<s.mipmaps.length;le++)L.__webglFramebuffer[re][le]=e.createFramebuffer()}else L.__webglFramebuffer[re]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){L.__webglFramebuffer=[];for(let re=0;re<s.mipmaps.length;re++)L.__webglFramebuffer[re]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(pe)for(let re=0,le=K.length;re<le;re++){const Oe=i.get(K[re]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=e.createTexture(),d.memory.textures++)}if(p.samples>0&&ye(p)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){const le=K[re];L.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[re]);const Oe=a.convert(le.format,le.colorSpace),Z=a.convert(le.type),ce=b(le.internalFormat,Oe,Z,le.colorSpace,p.isXRRenderTarget===!0),Ee=we(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,ce,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,L.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(L.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),He(e.TEXTURE_CUBE_MAP,s);for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0)for(let le=0;le<s.mipmaps.length;le++)de(L.__webglFramebuffer[re][le],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else de(L.__webglFramebuffer[re],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);c(s)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let re=0,le=K.length;re<le;re++){const Oe=K[re],Z=i.get(Oe);t.bindTexture(e.TEXTURE_2D,Z.__webglTexture),He(e.TEXTURE_2D,Oe),de(L.__webglFramebuffer,p,Oe,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,0),c(Oe)&&r(e.TEXTURE_2D)}t.unbindTexture()}else{let re=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(re=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,W.__webglTexture),He(re,s),s.mipmaps&&s.mipmaps.length>0)for(let le=0;le<s.mipmaps.length;le++)de(L.__webglFramebuffer[le],p,s,e.COLOR_ATTACHMENT0,re,le);else de(L.__webglFramebuffer,p,s,e.COLOR_ATTACHMENT0,re,0);c(s)&&r(re),t.unbindTexture()}p.depthBuffer&&Ae(p)}function Ne(p){const s=p.textures;for(let L=0,W=s.length;L<W;L++){const K=s[L];if(c(K)){const G=I(p),pe=i.get(K).__webglTexture;t.bindTexture(G,pe),r(G),t.unbindTexture()}}}const je=[],g=[];function dt(p){if(p.samples>0){if(ye(p)===!1){const s=p.textures,L=p.width,W=p.height;let K=e.COLOR_BUFFER_BIT;const G=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(p),re=s.length>1;if(re)for(let le=0;le<s.length;le++)t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let le=0;le<s.length;le++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[le]);const Oe=i.get(s[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}e.blitFramebuffer(0,0,L,W,0,0,L,W,K,e.NEAREST),v===!0&&(je.length=0,g.length=0,je.push(e.COLOR_ATTACHMENT0+le),p.depthBuffer&&p.resolveDepthBuffer===!1&&(je.push(G),g.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,g)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let le=0;le<s.length;le++){t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,pe.__webglColorRenderbuffer[le]);const Oe=i.get(s[le]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,Oe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&v){const s=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function we(p){return Math.min(o.maxSamples,p.samples)}function ye(p){const s=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function _e(p){const s=d.render.frame;_.get(p)!==s&&(_.set(p,s),p.update())}function Xe(p,s){const L=p.colorSpace,W=p.format,K=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||L!==vn&&L!==Gt&&(tt.getTransfer(L)===Ye?(W!==xt||K!==It)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),s}function he(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(E.width=p.naturalWidth||p.width,E.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(E.width=p.displayWidth,E.height=p.displayHeight):(E.width=p.width,E.height=p.height),E}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=Le,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ye}function Bf(e,n){function t(i,o=Gt){let a;const d=tt.getTransfer(o);if(i===It)return e.UNSIGNED_BYTE;if(i===dr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===pr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===xa)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Aa)return e.BYTE;if(i===Ra)return e.SHORT;if(i===_n)return e.UNSIGNED_SHORT;if(i===_r)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===wt)return e.FLOAT;if(i===gn)return e.HALF_FLOAT;if(i===ba)return e.ALPHA;if(i===Ca)return e.RGB;if(i===xt)return e.RGBA;if(i===Pa)return e.LUMINANCE;if(i===Ua)return e.LUMINANCE_ALPHA;if(i===Yn)return e.DEPTH_COMPONENT;if(i===hn)return e.DEPTH_STENCIL;if(i===La)return e.RED;if(i===gr)return e.RED_INTEGER;if(i===Da)return e.RG;if(i===vr)return e.RG_INTEGER;if(i===Er)return e.RGBA_INTEGER;if(i===An||i===Rn||i===bn||i===Cn)if(d===Ye)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===An)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===An)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ii||i===ri||i===ai||i===oi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ii)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ri)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ai)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===si||i===li||i===ci)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===si||i===li)return d===Ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ci)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fi||i===ui||i===di||i===pi||i===hi||i===mi||i===_i||i===gi||i===vi||i===Ei||i===Si||i===Mi||i===Ti||i===xi)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===fi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ui)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===di)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_i)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ei)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Si)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ti)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xi)return d===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pn||i===Ai||i===Ri)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Pn)return d===Ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ai)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ri)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wa||i===bi||i===Ci||i===Pi)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Pn)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bi)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ci)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pi)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===en?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Gf={type:"move"};class Nn{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new De,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new De),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new De,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new De),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const t=this._hand;if(t)for(const i of n.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,t,i){let o=null,a=null,d=null;const f=this._targetRay,v=this._grip,E=this._hand;if(n&&t.session.visibilityState!=="visible-blurred"){if(E&&n.hand){d=!0;for(const P of n.hand.values()){const c=t.getJointPose(P,i),r=this._getHandJoint(E,P);c!==null&&(r.matrix.fromArray(c.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=c.radius),r.visible=c!==null}const _=E.joints["index-finger-tip"],T=E.joints["thumb-tip"],m=_.position.distanceTo(T.position),S=.02,U=.005;E.inputState.pinching&&m>S+U?(E.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!E.inputState.pinching&&m<=S-U&&(E.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else v!==null&&n.gripSpace&&(a=t.getPose(n.gripSpace,i),a!==null&&(v.matrix.fromArray(a.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,a.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(a.linearVelocity)):v.hasLinearVelocity=!1,a.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(a.angularVelocity)):v.hasAngularVelocity=!1));f!==null&&(o=t.getPose(n.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return f!==null&&(f.visible=o!==null),v!==null&&(v.visible=a!==null),E!==null&&(E.visible=d!==null),this}_getHandJoint(n,t){if(n.joints[t.jointName]===void 0){const i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,n.joints[t.jointName]=i,n.add(i)}return n.joints[t.jointName]}}const Hf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vf=`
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

}`;class kf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const o=new hr,a=n.properties.get(o);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Nt({vertexShader:Hf,fragmentShader:Vf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zf extends kr{constructor(n,t){super();const i=this;let o=null,a=1,d=null,f="local-floor",v=1,E=null,_=null,T=null,m=null,S=null,U=null;const P=new kf,c=t.getContextAttributes();let r=null,I=null;const b=[],M=[],H=new ft;let D=null;const N=new un;N.viewport=new ct;const B=new un;B.viewport=new ct;const h=[N,B],u=new zr;let C=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=b[k];return J===void 0&&(J=new Nn,b[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=b[k];return J===void 0&&(J=new Nn,b[k]=J),J.getGripSpace()},this.getHand=function(k){let J=b[k];return J===void 0&&(J=new Nn,b[k]=J),J.getHandSpace()};function V(k){const J=M.indexOf(k.inputSource);if(J===-1)return;const de=b[J];de!==void 0&&(de.update(k.inputSource,k.frame,E||d),de.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",Q);for(let k=0;k<b.length;k++){const J=M[k];J!==null&&(M[k]=null,b[k].disconnect(J))}C=null,q=null,P.reset(),n.setRenderTarget(r),S=null,m=null,T=null,o=null,I=null,Ze.stop(),i.isPresenting=!1,n.setPixelRatio(D),n.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){f=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||d},this.setReferenceSpace=function(k){E=k},this.getBaseLayer=function(){return m!==null?m:S},this.getBinding=function(){return T},this.getFrame=function(){return U},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(r=n.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",Q),c.xrCompatible!==!0&&await t.makeXRCompatible(),D=n.getPixelRatio(),n.getSize(H),o.enabledFeatures!==void 0&&o.enabledFeatures.includes("layers")){let de=null,ie=null,Se=null;c.depth&&(Se=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=c.stencil?hn:Yn,ie=c.stencil?en:tn);const Ae={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};T=new XRWebGLBinding(o,t),m=T.createProjectionLayer(Ae),o.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),I=new zt(m.textureWidth,m.textureHeight,{format:xt,type:It,depthTexture:new cr(m.textureWidth,m.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:c.stencil,colorSpace:n.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{const de={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new zt(S.framebufferWidth,S.framebufferHeight,{format:xt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:c.stencil})}I.isXRRenderTarget=!0,this.setFoveation(v),E=null,d=await o.requestReferenceSpace(f),Ze.setContext(o),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function Q(k){for(let J=0;J<k.removed.length;J++){const de=k.removed[J],ie=M.indexOf(de);ie>=0&&(M[ie]=null,b[ie].disconnect(de))}for(let J=0;J<k.added.length;J++){const de=k.added[J];let ie=M.indexOf(de);if(ie===-1){for(let Ae=0;Ae<b.length;Ae++)if(Ae>=M.length){M.push(de),ie=Ae;break}else if(M[Ae]===null){M[Ae]=de,ie=Ae;break}if(ie===-1)break}const Se=b[ie];Se&&Se.connect(de)}}const z=new De,j=new De;function F(k,J,de){z.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);const ie=z.distanceTo(j),Se=J.projectionMatrix.elements,Ae=de.projectionMatrix.elements,Le=Se[14]/(Se[10]-1),$e=Se[14]/(Se[10]+1),Ne=(Se[9]+1)/Se[5],je=(Se[9]-1)/Se[5],g=(Se[8]-1)/Se[0],dt=(Ae[8]+1)/Ae[0],we=Le*g,ye=Le*dt,_e=ie/(-g+dt),Xe=_e*-g;if(J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Xe),k.translateZ(_e),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Se[10]===-1)k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const he=Le+_e,p=$e+_e,s=we-Xe,L=ye+(ie-Xe),W=Ne*$e/p*he,K=je*$e/p*he;k.projectionMatrix.makePerspective(s,L,W,K,he,p),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function me(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let J=k.near,de=k.far;P.texture!==null&&(P.depthNear>0&&(J=P.depthNear),P.depthFar>0&&(de=P.depthFar)),u.near=B.near=N.near=J,u.far=B.far=N.far=de,(C!==u.near||q!==u.far)&&(o.updateRenderState({depthNear:u.near,depthFar:u.far}),C=u.near,q=u.far),N.layers.mask=k.layers.mask|2,B.layers.mask=k.layers.mask|4,u.layers.mask=N.layers.mask|B.layers.mask;const ie=k.parent,Se=u.cameras;me(u,ie);for(let Ae=0;Ae<Se.length;Ae++)me(Se[Ae],ie);Se.length===2?F(u,N,B):u.projectionMatrix.copy(N.projectionMatrix),Me(k,u,ie)};function Me(k,J,de){de===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Wr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return u},this.getFoveation=function(){if(!(m===null&&S===null))return v},this.setFoveation=function(k){v=k,m!==null&&(m.fixedFoveation=k),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=k)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(u)};let Ue=null;function He(k,J){if(_=J.getViewerPose(E||d),U=J,_!==null){const de=_.views;S!==null&&(n.setRenderTargetFramebuffer(I,S.framebuffer),n.setRenderTarget(I));let ie=!1;de.length!==u.cameras.length&&(u.cameras.length=0,ie=!0);for(let Ae=0;Ae<de.length;Ae++){const Le=de[Ae];let $e=null;if(S!==null)$e=S.getViewport(Le);else{const je=T.getViewSubImage(m,Le);$e=je.viewport,Ae===0&&(n.setRenderTargetTextures(I,je.colorTexture,m.ignoreDepthValues?void 0:je.depthStencilTexture),n.setRenderTarget(I))}let Ne=h[Ae];Ne===void 0&&(Ne=new un,Ne.layers.enable(Ae),Ne.viewport=new ct,h[Ae]=Ne),Ne.matrix.fromArray(Le.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Le.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set($e.x,$e.y,$e.width,$e.height),Ae===0&&(u.matrix.copy(Ne.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale)),ie===!0&&u.cameras.push(Ne)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Ae=T.getDepthInformation(de[0]);Ae&&Ae.isValid&&Ae.texture&&P.init(n,Ae,o.renderState)}}for(let de=0;de<b.length;de++){const ie=M[de],Se=b[de];ie!==null&&Se!==void 0&&Se.update(ie,J,E||d)}Ue&&Ue(k,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),U=null}const Ze=new Ar;Ze.setAnimationLoop(He),this.setAnimationLoop=function(k){Ue=k},this.dispose=function(){}}}const Ut=new Tr,Wf=new kt;function Xf(e,n){function t(c,r){c.matrixAutoUpdate===!0&&c.updateMatrix(),r.value.copy(c.matrix)}function i(c,r){r.color.getRGB(c.fogColor.value,Mr(e)),r.isFog?(c.fogNear.value=r.near,c.fogFar.value=r.far):r.isFogExp2&&(c.fogDensity.value=r.density)}function o(c,r,I,b,M){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(c,r):r.isMeshToonMaterial?(a(c,r),T(c,r)):r.isMeshPhongMaterial?(a(c,r),_(c,r)):r.isMeshStandardMaterial?(a(c,r),m(c,r),r.isMeshPhysicalMaterial&&S(c,r,M)):r.isMeshMatcapMaterial?(a(c,r),U(c,r)):r.isMeshDepthMaterial?a(c,r):r.isMeshDistanceMaterial?(a(c,r),P(c,r)):r.isMeshNormalMaterial?a(c,r):r.isLineBasicMaterial?(d(c,r),r.isLineDashedMaterial&&f(c,r)):r.isPointsMaterial?v(c,r,I,b):r.isSpriteMaterial?E(c,r):r.isShadowMaterial?(c.color.value.copy(r.color),c.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function a(c,r){c.opacity.value=r.opacity,r.color&&c.diffuse.value.copy(r.color),r.emissive&&c.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(c.map.value=r.map,t(r.map,c.mapTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.bumpMap&&(c.bumpMap.value=r.bumpMap,t(r.bumpMap,c.bumpMapTransform),c.bumpScale.value=r.bumpScale,r.side===_t&&(c.bumpScale.value*=-1)),r.normalMap&&(c.normalMap.value=r.normalMap,t(r.normalMap,c.normalMapTransform),c.normalScale.value.copy(r.normalScale),r.side===_t&&c.normalScale.value.negate()),r.displacementMap&&(c.displacementMap.value=r.displacementMap,t(r.displacementMap,c.displacementMapTransform),c.displacementScale.value=r.displacementScale,c.displacementBias.value=r.displacementBias),r.emissiveMap&&(c.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,c.emissiveMapTransform)),r.specularMap&&(c.specularMap.value=r.specularMap,t(r.specularMap,c.specularMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest);const I=n.get(r),b=I.envMap,M=I.envMapRotation;b&&(c.envMap.value=b,Ut.copy(M),Ut.x*=-1,Ut.y*=-1,Ut.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ut.y*=-1,Ut.z*=-1),c.envMapRotation.value.setFromMatrix4(Wf.makeRotationFromEuler(Ut)),c.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=r.reflectivity,c.ior.value=r.ior,c.refractionRatio.value=r.refractionRatio),r.lightMap&&(c.lightMap.value=r.lightMap,c.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,c.lightMapTransform)),r.aoMap&&(c.aoMap.value=r.aoMap,c.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,c.aoMapTransform))}function d(c,r){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,r.map&&(c.map.value=r.map,t(r.map,c.mapTransform))}function f(c,r){c.dashSize.value=r.dashSize,c.totalSize.value=r.dashSize+r.gapSize,c.scale.value=r.scale}function v(c,r,I,b){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,c.size.value=r.size*I,c.scale.value=b*.5,r.map&&(c.map.value=r.map,t(r.map,c.uvTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest)}function E(c,r){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,c.rotation.value=r.rotation,r.map&&(c.map.value=r.map,t(r.map,c.mapTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest)}function _(c,r){c.specular.value.copy(r.specular),c.shininess.value=Math.max(r.shininess,1e-4)}function T(c,r){r.gradientMap&&(c.gradientMap.value=r.gradientMap)}function m(c,r){c.metalness.value=r.metalness,r.metalnessMap&&(c.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,c.metalnessMapTransform)),c.roughness.value=r.roughness,r.roughnessMap&&(c.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,c.roughnessMapTransform)),r.envMap&&(c.envMapIntensity.value=r.envMapIntensity)}function S(c,r,I){c.ior.value=r.ior,r.sheen>0&&(c.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),c.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(c.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,c.sheenColorMapTransform)),r.sheenRoughnessMap&&(c.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,c.sheenRoughnessMapTransform))),r.clearcoat>0&&(c.clearcoat.value=r.clearcoat,c.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(c.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,c.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(c.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===_t&&c.clearcoatNormalScale.value.negate())),r.dispersion>0&&(c.dispersion.value=r.dispersion),r.iridescence>0&&(c.iridescence.value=r.iridescence,c.iridescenceIOR.value=r.iridescenceIOR,c.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(c.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,c.iridescenceMapTransform)),r.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),r.transmission>0&&(c.transmission.value=r.transmission,c.transmissionSamplerMap.value=I.texture,c.transmissionSamplerSize.value.set(I.width,I.height),r.transmissionMap&&(c.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,c.transmissionMapTransform)),c.thickness.value=r.thickness,r.thicknessMap&&(c.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=r.attenuationDistance,c.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(c.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(c.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=r.specularIntensity,c.specularColor.value.copy(r.specularColor),r.specularColorMap&&(c.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,c.specularColorMapTransform)),r.specularIntensityMap&&(c.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,c.specularIntensityMapTransform))}function U(c,r){r.matcap&&(c.matcap.value=r.matcap)}function P(c,r){const I=n.get(r).light;c.referencePosition.value.setFromMatrixPosition(I.matrixWorld),c.nearDistance.value=I.shadow.camera.near,c.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Yf(e,n,t,i){let o={},a={},d=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function v(I,b){const M=b.program;i.uniformBlockBinding(I,M)}function E(I,b){let M=o[I.id];M===void 0&&(U(I),M=_(I),o[I.id]=M,I.addEventListener("dispose",c));const H=b.program;i.updateUBOMapping(I,H);const D=n.render.frame;a[I.id]!==D&&(m(I),a[I.id]=D)}function _(I){const b=T();I.__bindingPointIndex=b;const M=e.createBuffer(),H=I.__size,D=I.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,H,D),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,M),M}function T(){for(let I=0;I<f;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(I){const b=o[I.id],M=I.uniforms,H=I.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let D=0,N=M.length;D<N;D++){const B=Array.isArray(M[D])?M[D]:[M[D]];for(let h=0,u=B.length;h<u;h++){const C=B[h];if(S(C,D,h,H)===!0){const q=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let Q=0;Q<V.length;Q++){const z=V[Q],j=P(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,q+Y,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,Y),Y+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(I,b,M,H){const D=I.value,N=b+"_"+M;if(H[N]===void 0)return typeof D=="number"||typeof D=="boolean"?H[N]=D:H[N]=D.clone(),!0;{const B=H[N];if(typeof D=="number"||typeof D=="boolean"){if(B!==D)return H[N]=D,!0}else if(B.equals(D)===!1)return B.copy(D),!0}return!1}function U(I){const b=I.uniforms;let M=0;const H=16;for(let N=0,B=b.length;N<B;N++){const h=Array.isArray(b[N])?b[N]:[b[N]];for(let u=0,C=h.length;u<C;u++){const q=h[u],V=Array.isArray(q.value)?q.value:[q.value];for(let Y=0,Q=V.length;Y<Q;Y++){const z=V[Y],j=P(z),F=M%H,me=F%j.boundary,Me=F+me;M+=me,Me!==0&&H-Me<j.storage&&(M+=H-Me),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=j.storage}}}const D=M%H;return D>0&&(M+=H-D),I.__size=M,I.__cache={},this}function P(I){const b={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(b.boundary=4,b.storage=4):I.isVector2?(b.boundary=8,b.storage=8):I.isVector3||I.isColor?(b.boundary=16,b.storage=12):I.isVector4?(b.boundary=16,b.storage=16):I.isMatrix3?(b.boundary=48,b.storage=48):I.isMatrix4?(b.boundary=64,b.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),b}function c(I){const b=I.target;b.removeEventListener("dispose",c);const M=d.indexOf(b.__bindingPointIndex);d.splice(M,1),e.deleteBuffer(o[b.id]),delete o[b.id],delete a[b.id]}function r(){for(const I in o)e.deleteBuffer(o[I]);d=[],o={},a={}}return{bind:v,update:E,dispose:r}}class Kf{constructor(n={}){const{canvas:t=Nr(),context:i=null,depth:o=!0,stencil:a=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:E=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:T=!1,reverseDepthBuffer:m=!1}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=d;const U=new Uint32Array(4),P=new Int32Array(4);let c=null,r=null;const I=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Or,this.toneMapping=Rt,this.toneMappingExposure=1;const M=this;let H=!1,D=0,N=0,B=null,h=-1,u=null;const C=new ct,q=new ct;let V=null;const Y=new Ke(0);let Q=0,z=t.width,j=t.height,F=1,me=null,Me=null;const Ue=new ct(0,0,z,j),He=new ct(0,0,z,j);let Ze=!1;const k=new lr;let J=!1,de=!1;this.transmissionResolutionScale=1;const ie=new kt,Se=new kt,Ae=new De,Le=new ct,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function je(){return B===null?F:1}let g=i;function dt(l,A){return t.getContext(l,A)}try{const l={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:v,preserveDrawingBuffer:E,powerPreference:_,failIfMajorPerformanceCaveat:T};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fr}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),g===null){const A="webgl2";if(g=dt(A,l),g===null)throw dt(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(l){throw console.error("THREE.WebGLRenderer: "+l.message),l}let we,ye,_e,Xe,he,p,s,L,W,K,G,pe,re,le,Oe,Z,ce,Ee,Te,fe,Ie,Ce,We,x;function te(){we=new tc(g),we.init(),Ce=new Bf(g,we),ye=new $l(g,we,n,Ce),_e=new Of(g,we),ye.reverseDepthBuffer&&m&&_e.buffers.depth.setReversed(!0),Xe=new rc(g),he=new xf,p=new Ff(g,we,_e,he,ye,Ce,Xe),s=new Ql(M),L=new ec(M),W=new fo(g),We=new ql(g,W),K=new nc(g,W,Xe,We),G=new oc(g,K,W,Xe),Te=new ac(g,ye,p),Z=new Zl(he),pe=new Tf(M,s,L,we,ye,We,Z),re=new Xf(M,he),le=new Rf,Oe=new Df(we),Ee=new Yl(M,s,L,_e,G,S,v),ce=new If(M,G,ye),x=new Yf(g,Xe,ye,_e),fe=new Kl(g,we,Xe),Ie=new ic(g,we,Xe),Xe.programs=pe.programs,M.capabilities=ye,M.extensions=we,M.properties=he,M.renderLists=le,M.shadowMap=ce,M.state=_e,M.info=Xe}te();const O=new zf(M,g);this.xr=O,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const l=we.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=we.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(l){l!==void 0&&(F=l,this.setSize(z,j,!1))},this.getSize=function(l){return l.set(z,j)},this.setSize=function(l,A,w=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=l,j=A,t.width=Math.floor(l*F),t.height=Math.floor(A*F),w===!0&&(t.style.width=l+"px",t.style.height=A+"px"),this.setViewport(0,0,l,A)},this.getDrawingBufferSize=function(l){return l.set(z*F,j*F).floor()},this.setDrawingBufferSize=function(l,A,w){z=l,j=A,F=w,t.width=Math.floor(l*w),t.height=Math.floor(A*w),this.setViewport(0,0,l,A)},this.getCurrentViewport=function(l){return l.copy(C)},this.getViewport=function(l){return l.copy(Ue)},this.setViewport=function(l,A,w,y){l.isVector4?Ue.set(l.x,l.y,l.z,l.w):Ue.set(l,A,w,y),_e.viewport(C.copy(Ue).multiplyScalar(F).round())},this.getScissor=function(l){return l.copy(He)},this.setScissor=function(l,A,w,y){l.isVector4?He.set(l.x,l.y,l.z,l.w):He.set(l,A,w,y),_e.scissor(q.copy(He).multiplyScalar(F).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(l){_e.setScissorTest(Ze=l)},this.setOpaqueSort=function(l){me=l},this.setTransparentSort=function(l){Me=l},this.getClearColor=function(l){return l.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(l=!0,A=!0,w=!0){let y=0;if(l){let R=!1;if(B!==null){const $=B.texture.format;R=$===Er||$===vr||$===gr}if(R){const $=B.texture.type,ne=$===It||$===tn||$===_n||$===en||$===dr||$===pr,se=Ee.getClearColor(),ue=Ee.getClearAlpha(),xe=se.r,Re=se.g,ge=se.b;ne?(U[0]=xe,U[1]=Re,U[2]=ge,U[3]=ue,g.clearBufferuiv(g.COLOR,0,U)):(P[0]=xe,P[1]=Re,P[2]=ge,P[3]=ue,g.clearBufferiv(g.COLOR,0,P))}else y|=g.COLOR_BUFFER_BIT}A&&(y|=g.DEPTH_BUFFER_BIT),w&&(y|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ee.dispose(),le.dispose(),Oe.dispose(),he.dispose(),s.dispose(),L.dispose(),G.dispose(),We.dispose(),x.dispose(),pe.dispose(),O.dispose(),O.removeEventListener("sessionstart",Zn),O.removeEventListener("sessionend",Qn),bt.stop()};function X(l){l.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const l=Xe.autoReset,A=ce.enabled,w=ce.autoUpdate,y=ce.needsUpdate,R=ce.type;te(),Xe.autoReset=l,ce.enabled=A,ce.autoUpdate=w,ce.needsUpdate=y,ce.type=R}function ae(l){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function be(l){const A=l.target;A.removeEventListener("dispose",be),Qe(A)}function Qe(l){at(l),he.remove(l)}function at(l){const A=he.get(l).programs;A!==void 0&&(A.forEach(function(w){pe.releaseProgram(w)}),l.isShaderMaterial&&pe.releaseShaderCache(l))}this.renderBufferDirect=function(l,A,w,y,R,$){A===null&&(A=$e);const ne=R.isMesh&&R.matrixWorld.determinant()<0,se=Ur(l,A,w,y,R);_e.setMaterial(y,ne);let ue=w.index,xe=1;if(y.wireframe===!0){if(ue=K.getWireframeAttribute(w),ue===void 0)return;xe=2}const Re=w.drawRange,ge=w.attributes.position;let Fe=Re.start*xe,Ve=(Re.start+Re.count)*xe;$!==null&&(Fe=Math.max(Fe,$.start*xe),Ve=Math.min(Ve,($.start+$.count)*xe)),ue!==null?(Fe=Math.max(Fe,0),Ve=Math.min(Ve,ue.count)):ge!=null&&(Fe=Math.max(Fe,0),Ve=Math.min(Ve,ge.count));const et=Ve-Fe;if(et<0||et===1/0)return;We.setup(R,y,se,w,ue);let Je,Be=fe;if(ue!==null&&(Je=W.get(ue),Be=Ie,Be.setIndex(Je)),R.isMesh)y.wireframe===!0?(_e.setLineWidth(y.wireframeLinewidth*je()),Be.setMode(g.LINES)):Be.setMode(g.TRIANGLES);else if(R.isLine){let ve=y.linewidth;ve===void 0&&(ve=1),_e.setLineWidth(ve*je()),R.isLineSegments?Be.setMode(g.LINES):R.isLineLoop?Be.setMode(g.LINE_LOOP):Be.setMode(g.LINE_STRIP)}else R.isPoints?Be.setMode(g.POINTS):R.isSprite&&Be.setMode(g.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Be.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Be.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const ve=R._multiDrawStarts,rt=R._multiDrawCounts,ke=R._multiDrawCount,vt=ue?W.get(ue).bytesPerElement:1,Ot=he.get(y).currentProgram.getUniforms();for(let ut=0;ut<ke;ut++)Ot.setValue(g,"_gl_DrawID",ut),Be.render(ve[ut]/vt,rt[ut])}else if(R.isInstancedMesh)Be.renderInstances(Fe,et,R.count);else if(w.isInstancedBufferGeometry){const ve=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,rt=Math.min(w.instanceCount,ve);Be.renderInstances(Fe,et,rt)}else Be.render(Fe,et)};function ze(l,A,w){l.transparent===!0&&l.side===Tt&&l.forceSinglePass===!1?(l.side=_t,l.needsUpdate=!0,an(l,A,w),l.side=jt,l.needsUpdate=!0,an(l,A,w),l.side=Tt):an(l,A,w)}this.compile=function(l,A,w=null){w===null&&(w=l),r=Oe.get(w),r.init(A),b.push(r),w.traverseVisible(function(R){R.isLight&&R.layers.test(A.layers)&&(r.pushLight(R),R.castShadow&&r.pushShadow(R))}),l!==w&&l.traverseVisible(function(R){R.isLight&&R.layers.test(A.layers)&&(r.pushLight(R),R.castShadow&&r.pushShadow(R))}),r.setupLights();const y=new Set;return l.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const $=R.material;if($)if(Array.isArray($))for(let ne=0;ne<$.length;ne++){const se=$[ne];ze(se,w,R),y.add(se)}else ze($,w,R),y.add($)}),b.pop(),r=null,y},this.compileAsync=function(l,A,w=null){const y=this.compile(l,A,w);return new Promise(R=>{function $(){if(y.forEach(function(ne){he.get(ne).currentProgram.isReady()&&y.delete(ne)}),y.size===0){R(l);return}setTimeout($,10)}we.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let gt=null;function St(l){gt&&gt(l)}function Zn(){bt.stop()}function Qn(){bt.start()}const bt=new Ar;bt.setAnimationLoop(St),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(l){gt=l,O.setAnimationLoop(l),l===null?bt.stop():bt.start()},O.addEventListener("sessionstart",Zn),O.addEventListener("sessionend",Qn),this.render=function(l,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(A),A=O.getCamera()),l.isScene===!0&&l.onBeforeRender(M,l,A,B),r=Oe.get(l,b.length),r.init(A),b.push(r),Se.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),k.setFromProjectionMatrix(Se),de=this.localClippingEnabled,J=Z.init(this.clippingPlanes,de),c=le.get(l,I.length),c.init(),I.push(c),O.enabled===!0&&O.isPresenting===!0){const $=M.xr.getDepthSensingMesh();$!==null&&Mn($,A,-1/0,M.sortObjects)}Mn(l,A,0,M.sortObjects),c.finish(),M.sortObjects===!0&&c.sort(me,Me),Ne=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ne&&Ee.addToRenderList(c,l),this.info.render.frame++,J===!0&&Z.beginShadows();const w=r.state.shadowsArray;ce.render(w,l,A),J===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const y=c.opaque,R=c.transmissive;if(r.setupLights(),A.isArrayCamera){const $=A.cameras;if(R.length>0)for(let ne=0,se=$.length;ne<se;ne++){const ue=$[ne];jn(y,R,l,ue)}Ne&&Ee.render(l);for(let ne=0,se=$.length;ne<se;ne++){const ue=$[ne];Jn(c,l,ue,ue.viewport)}}else R.length>0&&jn(y,R,l,A),Ne&&Ee.render(l),Jn(c,l,A);B!==null&&N===0&&(p.updateMultisampleRenderTarget(B),p.updateRenderTargetMipmap(B)),l.isScene===!0&&l.onAfterRender(M,l,A),We.resetDefaultState(),h=-1,u=null,b.pop(),b.length>0?(r=b[b.length-1],J===!0&&Z.setGlobalState(M.clippingPlanes,r.state.camera)):r=null,I.pop(),I.length>0?c=I[I.length-1]:c=null};function Mn(l,A,w,y){if(l.visible===!1)return;if(l.layers.test(A.layers)){if(l.isGroup)w=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(A);else if(l.isLight)r.pushLight(l),l.castShadow&&r.pushShadow(l);else if(l.isSprite){if(!l.frustumCulled||k.intersectsSprite(l)){y&&Le.setFromMatrixPosition(l.matrixWorld).applyMatrix4(Se);const ne=G.update(l),se=l.material;se.visible&&c.push(l,ne,se,w,Le.z,null)}}else if((l.isMesh||l.isLine||l.isPoints)&&(!l.frustumCulled||k.intersectsObject(l))){const ne=G.update(l),se=l.material;if(y&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),Le.copy(l.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Le.copy(ne.boundingSphere.center)),Le.applyMatrix4(l.matrixWorld).applyMatrix4(Se)),Array.isArray(se)){const ue=ne.groups;for(let xe=0,Re=ue.length;xe<Re;xe++){const ge=ue[xe],Fe=se[ge.materialIndex];Fe&&Fe.visible&&c.push(l,ne,Fe,w,Le.z,ge)}}else se.visible&&c.push(l,ne,se,w,Le.z,null)}}const $=l.children;for(let ne=0,se=$.length;ne<se;ne++)Mn($[ne],A,w,y)}function Jn(l,A,w,y){const R=l.opaque,$=l.transmissive,ne=l.transparent;r.setupLightsView(w),J===!0&&Z.setGlobalState(M.clippingPlanes,w),y&&_e.viewport(C.copy(y)),R.length>0&&rn(R,A,w),$.length>0&&rn($,A,w),ne.length>0&&rn(ne,A,w),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function jn(l,A,w,y){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[y.id]===void 0&&(r.state.transmissionRenderTarget[y.id]=new zt(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?gn:It,minFilter:$t,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const $=r.state.transmissionRenderTarget[y.id],ne=y.viewport||C;$.setSize(ne.z*M.transmissionResolutionScale,ne.w*M.transmissionResolutionScale);const se=M.getRenderTarget();M.setRenderTarget($),M.getClearColor(Y),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&Ee.render(w);const ue=M.toneMapping;M.toneMapping=Rt;const xe=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),r.setupLightsView(y),J===!0&&Z.setGlobalState(M.clippingPlanes,y),rn(l,w,y),p.updateMultisampleRenderTarget($),p.updateRenderTargetMipmap($),we.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ge=0,Fe=A.length;ge<Fe;ge++){const Ve=A[ge],et=Ve.object,Je=Ve.geometry,Be=Ve.material,ve=Ve.group;if(Be.side===Tt&&et.layers.test(y.layers)){const rt=Be.side;Be.side=_t,Be.needsUpdate=!0,ei(et,w,y,Je,Be,ve),Be.side=rt,Be.needsUpdate=!0,Re=!0}}Re===!0&&(p.updateMultisampleRenderTarget($),p.updateRenderTargetMipmap($))}M.setRenderTarget(se),M.setClearColor(Y,Q),xe!==void 0&&(y.viewport=xe),M.toneMapping=ue}function rn(l,A,w){const y=A.isScene===!0?A.overrideMaterial:null;for(let R=0,$=l.length;R<$;R++){const ne=l[R],se=ne.object,ue=ne.geometry,xe=y===null?ne.material:y,Re=ne.group;se.layers.test(w.layers)&&ei(se,A,w,ue,xe,Re)}}function ei(l,A,w,y,R,$){l.onBeforeRender(M,A,w,y,R,$),l.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),R.onBeforeRender(M,A,w,y,l,$),R.transparent===!0&&R.side===Tt&&R.forceSinglePass===!1?(R.side=_t,R.needsUpdate=!0,M.renderBufferDirect(w,A,y,R,l,$),R.side=jt,R.needsUpdate=!0,M.renderBufferDirect(w,A,y,R,l,$),R.side=Tt):M.renderBufferDirect(w,A,y,R,l,$),l.onAfterRender(M,A,w,y,R,$)}function an(l,A,w){A.isScene!==!0&&(A=$e);const y=he.get(l),R=r.state.lights,$=r.state.shadowsArray,ne=R.state.version,se=pe.getParameters(l,R.state,$,A,w),ue=pe.getProgramCacheKey(se);let xe=y.programs;y.environment=l.isMeshStandardMaterial?A.environment:null,y.fog=A.fog,y.envMap=(l.isMeshStandardMaterial?L:s).get(l.envMap||y.environment),y.envMapRotation=y.environment!==null&&l.envMap===null?A.environmentRotation:l.envMapRotation,xe===void 0&&(l.addEventListener("dispose",be),xe=new Map,y.programs=xe);let Re=xe.get(ue);if(Re!==void 0){if(y.currentProgram===Re&&y.lightsStateVersion===ne)return ni(l,se),Re}else se.uniforms=pe.getUniforms(l),l.onBeforeCompile(se,M),Re=pe.acquireProgram(se,ue),xe.set(ue,Re),y.uniforms=se.uniforms;const ge=y.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(ge.clippingPlanes=Z.uniform),ni(l,se),y.needsLights=Dr(l),y.lightsStateVersion=ne,y.needsLights&&(ge.ambientLightColor.value=R.state.ambient,ge.lightProbe.value=R.state.probe,ge.directionalLights.value=R.state.directional,ge.directionalLightShadows.value=R.state.directionalShadow,ge.spotLights.value=R.state.spot,ge.spotLightShadows.value=R.state.spotShadow,ge.rectAreaLights.value=R.state.rectArea,ge.ltc_1.value=R.state.rectAreaLTC1,ge.ltc_2.value=R.state.rectAreaLTC2,ge.pointLights.value=R.state.point,ge.pointLightShadows.value=R.state.pointShadow,ge.hemisphereLights.value=R.state.hemi,ge.directionalShadowMap.value=R.state.directionalShadowMap,ge.directionalShadowMatrix.value=R.state.directionalShadowMatrix,ge.spotShadowMap.value=R.state.spotShadowMap,ge.spotLightMatrix.value=R.state.spotLightMatrix,ge.spotLightMap.value=R.state.spotLightMap,ge.pointShadowMap.value=R.state.pointShadowMap,ge.pointShadowMatrix.value=R.state.pointShadowMatrix),y.currentProgram=Re,y.uniformsList=null,Re}function ti(l){if(l.uniformsList===null){const A=l.currentProgram.getUniforms();l.uniformsList=pn.seqWithValue(A.seq,l.uniforms)}return l.uniformsList}function ni(l,A){const w=he.get(l);w.outputColorSpace=A.outputColorSpace,w.batching=A.batching,w.batchingColor=A.batchingColor,w.instancing=A.instancing,w.instancingColor=A.instancingColor,w.instancingMorph=A.instancingMorph,w.skinning=A.skinning,w.morphTargets=A.morphTargets,w.morphNormals=A.morphNormals,w.morphColors=A.morphColors,w.morphTargetsCount=A.morphTargetsCount,w.numClippingPlanes=A.numClippingPlanes,w.numIntersection=A.numClipIntersection,w.vertexAlphas=A.vertexAlphas,w.vertexTangents=A.vertexTangents,w.toneMapping=A.toneMapping}function Ur(l,A,w,y,R){A.isScene!==!0&&(A=$e),p.resetTextureUnits();const $=A.fog,ne=y.isMeshStandardMaterial?A.environment:null,se=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:vn,ue=(y.isMeshStandardMaterial?L:s).get(y.envMap||ne),xe=y.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,Re=!!w.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),ge=!!w.morphAttributes.position,Fe=!!w.morphAttributes.normal,Ve=!!w.morphAttributes.color;let et=Rt;y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(et=M.toneMapping);const Je=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Be=Je!==void 0?Je.length:0,ve=he.get(y),rt=r.state.lights;if(J===!0&&(de===!0||l!==u)){const ot=l===u&&y.id===h;Z.setState(y,l,ot)}let ke=!1;y.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==rt.state.version||ve.outputColorSpace!==se||R.isBatchedMesh&&ve.batching===!1||!R.isBatchedMesh&&ve.batching===!0||R.isBatchedMesh&&ve.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&ve.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&ve.instancing===!1||!R.isInstancedMesh&&ve.instancing===!0||R.isSkinnedMesh&&ve.skinning===!1||!R.isSkinnedMesh&&ve.skinning===!0||R.isInstancedMesh&&ve.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&ve.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&ve.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&ve.instancingMorph===!1&&R.morphTexture!==null||ve.envMap!==ue||y.fog===!0&&ve.fog!==$||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Z.numPlanes||ve.numIntersection!==Z.numIntersection)||ve.vertexAlphas!==xe||ve.vertexTangents!==Re||ve.morphTargets!==ge||ve.morphNormals!==Fe||ve.morphColors!==Ve||ve.toneMapping!==et||ve.morphTargetsCount!==Be)&&(ke=!0):(ke=!0,ve.__version=y.version);let vt=ve.currentProgram;ke===!0&&(vt=an(y,A,R));let Ot=!1,ut=!1,Yt=!1;const qe=vt.getUniforms(),pt=ve.uniforms;if(_e.useProgram(vt.program)&&(Ot=!0,ut=!0,Yt=!0),y.id!==h&&(h=y.id,ut=!0),Ot||u!==l){_e.buffers.depth.getReversed()?(ie.copy(l.projectionMatrix),Br(ie),Gr(ie),qe.setValue(g,"projectionMatrix",ie)):qe.setValue(g,"projectionMatrix",l.projectionMatrix),qe.setValue(g,"viewMatrix",l.matrixWorldInverse);const st=qe.map.cameraPosition;st!==void 0&&st.setValue(g,Ae.setFromMatrixPosition(l.matrixWorld)),ye.logarithmicDepthBuffer&&qe.setValue(g,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&qe.setValue(g,"isOrthographic",l.isOrthographicCamera===!0),u!==l&&(u=l,ut=!0,Yt=!0)}if(R.isSkinnedMesh){qe.setOptional(g,R,"bindMatrix"),qe.setOptional(g,R,"bindMatrixInverse");const ot=R.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),qe.setValue(g,"boneTexture",ot.boneTexture,p))}R.isBatchedMesh&&(qe.setOptional(g,R,"batchingTexture"),qe.setValue(g,"batchingTexture",R._matricesTexture,p),qe.setOptional(g,R,"batchingIdTexture"),qe.setValue(g,"batchingIdTexture",R._indirectTexture,p),qe.setOptional(g,R,"batchingColorTexture"),R._colorsTexture!==null&&qe.setValue(g,"batchingColorTexture",R._colorsTexture,p));const ht=w.morphAttributes;if((ht.position!==void 0||ht.normal!==void 0||ht.color!==void 0)&&Te.update(R,w,vt),(ut||ve.receiveShadow!==R.receiveShadow)&&(ve.receiveShadow=R.receiveShadow,qe.setValue(g,"receiveShadow",R.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(pt.envMap.value=ue,pt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&A.environment!==null&&(pt.envMapIntensity.value=A.environmentIntensity),ut&&(qe.setValue(g,"toneMappingExposure",M.toneMappingExposure),ve.needsLights&&Lr(pt,Yt),$&&y.fog===!0&&re.refreshFogUniforms(pt,$),re.refreshMaterialUniforms(pt,y,F,j,r.state.transmissionRenderTarget[l.id]),pn.upload(g,ti(ve),pt,p)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(pn.upload(g,ti(ve),pt,p),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&qe.setValue(g,"center",R.center),qe.setValue(g,"modelViewMatrix",R.modelViewMatrix),qe.setValue(g,"normalMatrix",R.normalMatrix),qe.setValue(g,"modelMatrix",R.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){const ot=y.uniformsGroups;for(let st=0,Tn=ot.length;st<Tn;st++){const Ct=ot[st];x.update(Ct,vt),x.bind(Ct,vt)}}return vt}function Lr(l,A){l.ambientLightColor.needsUpdate=A,l.lightProbe.needsUpdate=A,l.directionalLights.needsUpdate=A,l.directionalLightShadows.needsUpdate=A,l.pointLights.needsUpdate=A,l.pointLightShadows.needsUpdate=A,l.spotLights.needsUpdate=A,l.spotLightShadows.needsUpdate=A,l.rectAreaLights.needsUpdate=A,l.hemisphereLights.needsUpdate=A}function Dr(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(l,A,w){he.get(l.texture).__webglTexture=A,he.get(l.depthTexture).__webglTexture=w;const y=he.get(l);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=w===void 0,y.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(l,A){const w=he.get(l);w.__webglFramebuffer=A,w.__useDefaultFramebuffer=A===void 0};const wr=g.createFramebuffer();this.setRenderTarget=function(l,A=0,w=0){B=l,D=A,N=w;let y=!0,R=null,$=!1,ne=!1;if(l){const ue=he.get(l);if(ue.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(g.FRAMEBUFFER,null),y=!1;else if(ue.__webglFramebuffer===void 0)p.setupRenderTarget(l);else if(ue.__hasExternalTextures)p.rebindTextures(l,he.get(l.texture).__webglTexture,he.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const ge=l.depthTexture;if(ue.__boundDepthTexture!==ge){if(ge!==null&&he.has(ge)&&(l.width!==ge.image.width||l.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");p.setupDepthRenderbuffer(l)}}const xe=l.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ne=!0);const Re=he.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(Re[A])?R=Re[A][w]:R=Re[A],$=!0):l.samples>0&&p.useMultisampledRTT(l)===!1?R=he.get(l).__webglMultisampledFramebuffer:Array.isArray(Re)?R=Re[w]:R=Re,C.copy(l.viewport),q.copy(l.scissor),V=l.scissorTest}else C.copy(Ue).multiplyScalar(F).floor(),q.copy(He).multiplyScalar(F).floor(),V=Ze;if(w!==0&&(R=wr),_e.bindFramebuffer(g.FRAMEBUFFER,R)&&y&&_e.drawBuffers(l,R),_e.viewport(C),_e.scissor(q),_e.setScissorTest(V),$){const ue=he.get(l.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+A,ue.__webglTexture,w)}else if(ne){const ue=he.get(l.texture),xe=A;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,ue.__webglTexture,w,xe)}else if(l!==null&&w!==0){const ue=he.get(l.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ue.__webglTexture,w)}h=-1},this.readRenderTargetPixels=function(l,A,w,y,R,$,ne){if(!(l&&l.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=he.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&ne!==void 0&&(se=se[ne]),se){_e.bindFramebuffer(g.FRAMEBUFFER,se);try{const ue=l.texture,xe=ue.format,Re=ue.type;if(!ye.textureFormatReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=l.width-y&&w>=0&&w<=l.height-R&&g.readPixels(A,w,y,R,Ce.convert(xe),Ce.convert(Re),$)}finally{const ue=B!==null?he.get(B).__webglFramebuffer:null;_e.bindFramebuffer(g.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(l,A,w,y,R,$,ne){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=he.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&ne!==void 0&&(se=se[ne]),se){const ue=l.texture,xe=ue.format,Re=ue.type;if(!ye.textureFormatReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(A>=0&&A<=l.width-y&&w>=0&&w<=l.height-R){_e.bindFramebuffer(g.FRAMEBUFFER,se);const ge=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,ge),g.bufferData(g.PIXEL_PACK_BUFFER,$.byteLength,g.STREAM_READ),g.readPixels(A,w,y,R,Ce.convert(xe),Ce.convert(Re),0);const Fe=B!==null?he.get(B).__webglFramebuffer:null;_e.bindFramebuffer(g.FRAMEBUFFER,Fe);const Ve=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await Hr(g,Ve,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,ge),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,$),g.deleteBuffer(ge),g.deleteSync(Ve),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(l,A=null,w=0){l.isTexture!==!0&&(Bt("WebGLRenderer: copyFramebufferToTexture function signature has changed."),A=arguments[0]||null,l=arguments[1]);const y=Math.pow(2,-w),R=Math.floor(l.image.width*y),$=Math.floor(l.image.height*y),ne=A!==null?A.x:0,se=A!==null?A.y:0;p.setTexture2D(l,0),g.copyTexSubImage2D(g.TEXTURE_2D,w,0,0,ne,se,R,$),_e.unbindTexture()};const yr=g.createFramebuffer(),Ir=g.createFramebuffer();this.copyTextureToTexture=function(l,A,w=null,y=null,R=0,$=null){l.isTexture!==!0&&(Bt("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,l=arguments[1],A=arguments[2],$=arguments[3]||0,w=null),$===null&&(R!==0?(Bt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=R,R=0):$=0);let ne,se,ue,xe,Re,ge,Fe,Ve,et;const Je=l.isCompressedTexture?l.mipmaps[$]:l.image;if(w!==null)ne=w.max.x-w.min.x,se=w.max.y-w.min.y,ue=w.isBox3?w.max.z-w.min.z:1,xe=w.min.x,Re=w.min.y,ge=w.isBox3?w.min.z:0;else{const ht=Math.pow(2,-R);ne=Math.floor(Je.width*ht),se=Math.floor(Je.height*ht),l.isDataArrayTexture?ue=Je.depth:l.isData3DTexture?ue=Math.floor(Je.depth*ht):ue=1,xe=0,Re=0,ge=0}y!==null?(Fe=y.x,Ve=y.y,et=y.z):(Fe=0,Ve=0,et=0);const Be=Ce.convert(A.format),ve=Ce.convert(A.type);let rt;A.isData3DTexture?(p.setTexture3D(A,0),rt=g.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(p.setTexture2DArray(A,0),rt=g.TEXTURE_2D_ARRAY):(p.setTexture2D(A,0),rt=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,A.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,A.unpackAlignment);const ke=g.getParameter(g.UNPACK_ROW_LENGTH),vt=g.getParameter(g.UNPACK_IMAGE_HEIGHT),Ot=g.getParameter(g.UNPACK_SKIP_PIXELS),ut=g.getParameter(g.UNPACK_SKIP_ROWS),Yt=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,Je.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Je.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,xe),g.pixelStorei(g.UNPACK_SKIP_ROWS,Re),g.pixelStorei(g.UNPACK_SKIP_IMAGES,ge);const qe=l.isDataArrayTexture||l.isData3DTexture,pt=A.isDataArrayTexture||A.isData3DTexture;if(l.isDepthTexture){const ht=he.get(l),ot=he.get(A),st=he.get(ht.__renderTarget),Tn=he.get(ot.__renderTarget);_e.bindFramebuffer(g.READ_FRAMEBUFFER,st.__webglFramebuffer),_e.bindFramebuffer(g.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let Ct=0;Ct<ue;Ct++)qe&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,he.get(l).__webglTexture,R,ge+Ct),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,he.get(A).__webglTexture,$,et+Ct)),g.blitFramebuffer(xe,Re,ne,se,Fe,Ve,ne,se,g.DEPTH_BUFFER_BIT,g.NEAREST);_e.bindFramebuffer(g.READ_FRAMEBUFFER,null),_e.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(R!==0||l.isRenderTargetTexture||he.has(l)){const ht=he.get(l),ot=he.get(A);_e.bindFramebuffer(g.READ_FRAMEBUFFER,yr),_e.bindFramebuffer(g.DRAW_FRAMEBUFFER,Ir);for(let st=0;st<ue;st++)qe?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ht.__webglTexture,R,ge+st):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ht.__webglTexture,R),pt?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ot.__webglTexture,$,et+st):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ot.__webglTexture,$),R!==0?g.blitFramebuffer(xe,Re,ne,se,Fe,Ve,ne,se,g.COLOR_BUFFER_BIT,g.NEAREST):pt?g.copyTexSubImage3D(rt,$,Fe,Ve,et+st,xe,Re,ne,se):g.copyTexSubImage2D(rt,$,Fe,Ve,xe,Re,ne,se);_e.bindFramebuffer(g.READ_FRAMEBUFFER,null),_e.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else pt?l.isDataTexture||l.isData3DTexture?g.texSubImage3D(rt,$,Fe,Ve,et,ne,se,ue,Be,ve,Je.data):A.isCompressedArrayTexture?g.compressedTexSubImage3D(rt,$,Fe,Ve,et,ne,se,ue,Be,Je.data):g.texSubImage3D(rt,$,Fe,Ve,et,ne,se,ue,Be,ve,Je):l.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,$,Fe,Ve,ne,se,Be,ve,Je.data):l.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,$,Fe,Ve,Je.width,Je.height,Be,Je.data):g.texSubImage2D(g.TEXTURE_2D,$,Fe,Ve,ne,se,Be,ve,Je);g.pixelStorei(g.UNPACK_ROW_LENGTH,ke),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,vt),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Ot),g.pixelStorei(g.UNPACK_SKIP_ROWS,ut),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Yt),$===0&&A.generateMipmaps&&g.generateMipmap(rt),_e.unbindTexture()},this.copyTextureToTexture3D=function(l,A,w=null,y=null,R=0){return l.isTexture!==!0&&(Bt("WebGLRenderer: copyTextureToTexture3D function signature has changed."),w=arguments[0]||null,y=arguments[1]||null,l=arguments[2],A=arguments[3],R=arguments[4]||0),Bt('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(l,A,w,y,R)},this.initRenderTarget=function(l){he.get(l).__webglFramebuffer===void 0&&p.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?p.setTextureCube(l,0):l.isData3DTexture?p.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?p.setTexture2DArray(l,0):p.setTexture2D(l,0),_e.unbindTexture()},this.resetState=function(){D=0,N=0,B=null,_e.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=tt._getUnpackColorSpace()}}function $f(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),a={},d={},f=e[0].morphTargetsRelative,v=new qn;let E=0;for(let _=0;_<e.length;++_){const T=e[_];let m=0;if(t!==(T.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in T.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(T.attributes[S]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(f!==T.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in T.morphAttributes){if(!o.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;d[S]===void 0&&(d[S]=[]),d[S].push(T.morphAttributes[S])}if(n){let S;if(t)S=T.index.count;else if(T.attributes.position!==void 0)S=T.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;v.addGroup(E,S,_),E+=S}}if(t){let _=0;const T=[];for(let m=0;m<e.length;++m){const S=e[m].index;for(let U=0;U<S.count;++U)T.push(S.getX(U)+_);_+=e[m].attributes.position.count}v.setIndex(T)}for(const _ in a){const T=sr(a[_]);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;v.setAttribute(_,T)}for(const _ in d){const T=d[_][0].length;if(T===0)break;v.morphAttributes=v.morphAttributes||{},v.morphAttributes[_]=[];for(let m=0;m<T;++m){const S=[];for(let P=0;P<d[_].length;++P)S.push(d[_][P][m]);const U=sr(S);if(!U)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;v.morphAttributes[_].push(U)}}return v}function sr(e){let n,t,i,o=-1,a=0;for(let E=0;E<e.length;++E){const _=e[E];if(n===void 0&&(n=_.array.constructor),n!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=_.itemSize),t!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=_.normalized),i!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=_.gpuType),o!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=_.count*t}const d=new n(a),f=new Jt(d,t,i);let v=0;for(let E=0;E<e.length;++E){const _=e[E];if(_.isInterleavedBufferAttribute){const T=v/t;for(let m=0,S=_.count;m<S;m++)for(let U=0;U<t;U++){const P=_.getComponent(m,U);f.setComponent(m+T,U,P)}}else d.set(_.array,v);v+=_.count*t}return o!==void 0&&(f.gpuType=o),f}function Zf(e,n){if(n===lo)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Oi||n===co){let t=e.getIndex();if(t===null){const d=[],f=e.getAttribute("position");if(f!==void 0){for(let v=0;v<f.count;v++)d.push(v);e.setIndex(d),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,o=[];if(n===Oi)for(let d=1;d<=i;d++)o.push(t.getX(0)),o.push(t.getX(d)),o.push(t.getX(d+1));else for(let d=0;d<i;d++)d%2===0?(o.push(t.getX(d)),o.push(t.getX(d+1)),o.push(t.getX(d+2))):(o.push(t.getX(d+2)),o.push(t.getX(d+1)),o.push(t.getX(d)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=e.clone();return a.setIndex(o),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const Kt=new De;function mt(e,n,t,i,o,a){const d=2*Math.PI*o/4,f=Math.max(a-2*o,0),v=Math.PI/4;Kt.copy(n),Kt[i]=0,Kt.normalize();const E=.5*d/(d+f),_=1-Kt.angleTo(e)/v;return Math.sign(Kt[t])===1?_*E:f/(d+f)+E+E*(1-_)}class Qf extends Kn{constructor(n=1,t=1,i=1,o=2,a=.1){if(o=o*2+1,a=Math.min(n/2,t/2,i/2,a),super(1,1,1,o,o,o),o===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const f=new De,v=new De,E=new De(n,t,i).divideScalar(2).subScalar(a),_=this.attributes.position.array,T=this.attributes.normal.array,m=this.attributes.uv.array,S=_.length/6,U=new De,P=.5/o;for(let c=0,r=0;c<_.length;c+=3,r+=2)switch(f.fromArray(_,c),v.copy(f),v.x-=Math.sign(v.x)*P,v.y-=Math.sign(v.y)*P,v.z-=Math.sign(v.z)*P,v.normalize(),_[c+0]=E.x*Math.sign(f.x)+v.x*a,_[c+1]=E.y*Math.sign(f.y)+v.y*a,_[c+2]=E.z*Math.sign(f.z)+v.z*a,T[c+0]=v.x,T[c+1]=v.y,T[c+2]=v.z,Math.floor(c/S)){case 0:U.set(1,0,0),m[r+0]=mt(U,v,"z","y",a,i),m[r+1]=1-mt(U,v,"y","z",a,t);break;case 1:U.set(-1,0,0),m[r+0]=1-mt(U,v,"z","y",a,i),m[r+1]=1-mt(U,v,"y","z",a,t);break;case 2:U.set(0,1,0),m[r+0]=1-mt(U,v,"x","z",a,n),m[r+1]=mt(U,v,"z","x",a,i);break;case 3:U.set(0,-1,0),m[r+0]=1-mt(U,v,"x","z",a,n),m[r+1]=1-mt(U,v,"z","x",a,i);break;case 4:U.set(0,0,1),m[r+0]=1-mt(U,v,"x","y",a,n),m[r+1]=1-mt(U,v,"y","x",a,t);break;case 5:U.set(0,0,-1),m[r+0]=mt(U,v,"x","y",a,n),m[r+1]=1-mt(U,v,"y","x",a,t);break}}}export{Qf as R,Pe as S,Kf as W,$f as m,Zf as t};
