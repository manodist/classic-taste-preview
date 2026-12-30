import{v as S,cL as A,cf as E}from"./index-YmlLNJs6.js";import{f as k,V as Z,al as O,i as T,I as W,P as R,l as H,D as $,M as Y,ab as U,r as q,F as J,C as Q,ah as ee}from"./three-BugEVxbb.js";const V=3.2,te=12,D=1.8,K=2.6,ne={spark:[4,16753210],drop:[5,14218495],steam:[6,16052198],wind:[7,10337106]},ae={spring:16757192,summer:8959053,autumn:13268560,winter:16185855,christmas:16185855},v=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function re(x){const c=[],C=new k,_={value:new Z},L={value:0},G=new Set,f=new Set;let m;const h=new k;let g=V,r,M=D,I,P;const B=()=>{const t=new q().setAttribute("position",new J(Array.from({length:te*3},(e,i)=>Math.sin(i*31.7)*.97),3)),a=new U({uniforms:{age:{value:0},kind:{value:0},tint:{value:new Q}},transparent:!0,depthWrite:!1,vertexShader:`
        uniform float age, kind;
        void main() {
          vec3 p = position * vec3(0.65, 0.22, 0.65);
          p.xz += position.xz * age * 0.33;
          p.x += sin(age * 3. + position.z * 8.) * 0.23;
          p.y += kind == 1. ? age * 0.55 : kind >= 2. ? -age * (kind == 3. ? 0.38 : 0.75) : age * 0.18;
          // 불티는 솟구치고, 물방울은 튀었다가 떨어지고, 김은 좁게 피어오르고, 바람잎은 옆으로 날립니다.
          if (kind == 4.) p = vec3(p.x * 0.55, age * (0.55 + abs(position.y)), p.z * 0.55);
          if (kind == 5.) p = vec3(p.x, age * (1.3 + position.y * 0.6) - age * age * 1.5, p.z);
          if (kind == 6.) p = vec3(position.x * 0.04 + sin(age * 2.5 + position.y * 6.) * 0.035, abs(position.y) * 0.16 + age * 0.14, position.z * 0.04);
          if (kind == 7.) p = vec3(position.x + age * (0.9 + position.y * 0.3), position.y + sin(age * 4. + position.z * 7.) * 0.25, position.z + age * 0.4);
          vec4 at = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * at;
          gl_PointSize = clamp((kind == 1. || kind == 4. || kind == 5. ? 36. : 67.) / -at.z, 2., 11.);
        }`,fragmentShader:`
        uniform float age, kind;
        uniform vec3 tint;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float shape = kind == 1. || (kind >= 4. && kind <= 6.) ? length(p) : length(vec2(p.x + p.y * 0.5, p.y * 1.5));
          if (kind == 3.) shape = min(length(p), min(abs(p.x), min(abs(p.x + p.y * 1.73), abs(p.x - p.y * 1.73))) * 6.) + max(0., length(p) - 0.3) * 5.;
          float a = (1. - smoothstep(0.21, 0.49, shape)) * smoothstep(0., 0.25, age) * (1. - smoothstep(1.5, 3.2, age));
          if (kind == 5.) a *= 1. - smoothstep(0.8, 1.2, age);
          if (kind == 6.) a *= 0.5;
          gl_FragColor = vec4(tint, a);
          #include <colorspace_fragment>
        }`}),n=new ee(t,a);return n.frustumCulled=!1,x.add(n),n},N=(t,a,n=!1)=>{if(v())return;g=0,h.copy(t),n||(h.y+=.32),_.value.set(t.x,t.y,t.z,n?3:1.5);const e=m??(m=B());e.position.copy(h),e.visible=!0;const i=E.id==="winter"||E.id==="christmas";e.material.uniforms.kind.value=n?i?3:2:a?1:0,e.material.uniforms.tint.value.setHex(n?ae[E.id]:a?15268002:16766687)},z=(t,a)=>{if(v())return;g=0,h.copy(t),L.value=0,_.value.w=0;const n=m??(m=B());n.position.copy(h),n.visible=!0;const[e,i]=ne[a];n.material.uniforms.kind.value=e,n.material.uniforms.tint.value.setHex(i)},X=(t,a=1.3)=>{v()||(z(t,"drop"),r||(r=new T(new R(2,2).rotateX(-Math.PI/2),new U({uniforms:{age:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vAt; void main() { vAt = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float age; varying vec2 vAt;
          void main() {
            float r = length(vAt), a = 0.;
            for (int i = 0; i < 3; i++) {
              float t = age / 1.8 - float(i) * 0.16;
              if (t > 0.) a += (1. - smoothstep(0.012, 0.05, abs(r - t * 1.4))) * max(0., 1. - t * 1.25);
            }
            gl_FragColor = vec4(0.9, 0.98, 1., a * step(r, 1.) * 0.85);
            #include <colorspace_fragment>
          }`})),r.renderOrder=3,x.add(r)),r.position.copy(t),r.position.y+=.02,r.scale.setScalar(a),r.visible=!0,r.material.uniforms.age.value=M=0)},j=(t,a,n,e)=>{if(v())return;const i=I??(I=new T(new R(1,1,8,1).rotateX(-Math.PI/2).translate(.5,0,0),new H({color:16774106,side:$})));x.add(i),i.position.copy(t),i.rotation.set(0,a,0),i.scale.set(n,n,e),i.visible=!0;const o=i.geometry.getAttribute("position");let s=0;P&&f.delete(P),f.add(P=l=>{s=Math.min(1,s+l/.9);const p=Math.PI*Y.smoothstep(s,0,1);for(let d=0;d<o.count;d++){const b=d%9/8,y=p-Math.sin(p)*b*.5;o.setXY(d,Math.cos(y)*b,Math.sin(y)*b+.01)}return o.needsUpdate=!0,i.visible=s<1,s<1})};return{puff:z,splash:X,turnPage:j,boost(t,a,n,e){let i=0;const o=s=>(i=Math.max(0,i-s),i>0);return c.push({owner:t,bounds:a,level:0,react:s=>{v()||(i=K,f.add(o),z(e??s,n))}}),()=>i&&Math.min(1,i/1.2,(K-i)*4+.25)},water(t,a,n,e){c.push({owner:t,bounds:a,level:0,over:e,react:i=>X(i,n)})},steam(t,a,n=0){c.push({owner:t,bounds:new O(a,.16),level:n,react:()=>z(a,"steam")})},book(t,a,n,e,i,o=()=>!0,s){const l=new O(a,e*1.1);c.push({owner:t,level:s?-1:0,over:s,bounds:(p,d)=>o()?p.intersectSphere(l,d):null,react:()=>j(a,n,e,i)})},sway(t,a=!1){t.traverse(n=>{if(!(n instanceof T)||a&&!(n instanceof W))return;const e=n.material;if(Array.isArray(e)||G.has(e)||e.type!=="MeshLambertMaterial"&&e.type!=="MeshStandardMaterial")return;G.add(e);const i=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"|ambient-sway",e.onBeforeCompile=(s,l)=>{i.call(e,s,l),s.uniforms.ambientPulse=_,s.uniforms.ambientGain=L,s.vertexShader=`uniform vec4 ambientPulse; uniform float ambientGain;
`+s.vertexShader.replace("#include <project_vertex>",`
            if (abs(ambientGain) > 0.0001) {
              vec4 localAt = vec4(transformed, 1.);
              #ifdef USE_INSTANCING
                localAt = instanceMatrix * localAt;
              #endif
              vec3 worldAt = (modelMatrix * localAt).xyz;
              float nearPulse = 1. - smoothstep(0., ambientPulse.w, distance(worldAt, ambientPulse.xyz));
              transformed.x += ambientGain * nearPulse * smoothstep(0., 0.45, worldAt.y);
            }
            #include <project_vertex>`)}})},vegetation(t,a,n){c.push({owner:t,bounds:a,level:0,react:(e,i)=>N(n??e,i,!!n)})},lamp(t,a,n,e){let i=!0,o=1;const s=l=>{const p=Number(i);return o+=Math.sign(p-o)*Math.min(Math.abs(p-o),v()?1:l*4),e(o),o!==p};for(const l of a)c.push({owner:t,bounds:l,level:n,react:()=>{i=!i,f.add(s)}});return()=>o},mergedLampMaterial(t,a){const n=a.map(({x:o,z:s})=>new k(o,s,1)),e=t.onBeforeCompile,i=t.customProgramCacheKey();return t.customProgramCacheKey=()=>i+"|ambient-merged-lamps",t.onBeforeCompile=(o,s)=>{e.call(t,o,s),o.uniforms.ambientLamps={value:n},o.vertexShader=`varying vec2 vLampXZ;
`+o.vertexShader.replace("#include <project_vertex>",`vLampXZ = (modelMatrix * vec4(transformed, 1.)).xz;
#include <project_vertex>`),o.fragmentShader=`varying vec2 vLampXZ; uniform vec3 ambientLamps[${n.length}];
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            float lampPower = 1.;
            for (int i = 0; i < ${n.length}; i++) {
              if (distance(vLampXZ, ambientLamps[i].xy) < 0.35) lampPower = ambientLamps[i].z;
            }
            totalEmissiveRadiance *= lampPower;`).replace("uGlowMask * uGlowAmount","uGlowMask * uGlowAmount * lampPower")},n},tap(t,a,n,e,i,o,s=6){let l,p=n+.08;const d=new k;for(const u of c){if(u.level>=0&&a.level!==u.level||o&&u.over!==o||!ie(u.owner))continue;const w=typeof u.bounds=="function"?u.bounds(t,C):u.bounds instanceof O?t.intersectSphere(u.bounds,C):t.intersectBox(u.bounds,C);if(!w||Math.hypot(w.x-a.x,w.z-a.z)>s)continue;const F=w.distanceTo(t.origin);F>=p||(p=F,l=u,d.copy(w))}if(l)return l.react(d,i),!0;if(o||!e||a.zone!=="garden"||a.level!==0||Math.hypot(e.x-a.x,e.z-a.z)>6)return!1;const b=e.x>S.west&&e.x<S.east&&e.z>S.north&&e.z<S.south,y=Math.hypot((e.x-A.x)/A.rx,(e.z-A.z)/A.rz)<1.12;return(b||y)&&N(e,i),b||y},update(t,a){const n=f.size!==0;for(const e of f)e(t)||f.delete(e);return r?.visible&&(M+=t,r.material.uniforms.age.value=M,r.visible=M<D&&!v()),m?.visible&&(g+=t,m.visible=g<V&&(!a||Math.hypot(a.x-h.x,a.z-h.z)<16)&&!v(),m.material.uniforms.age.value=g,L.value=m.visible?Math.sin(g*19)*Math.max(0,1-g*.9)*.16:0),n},dispose(){f.clear(),G.clear();for(const t of[r,I])t?.removeFromParent(),t?.geometry.dispose(),t?.material.dispose();r=I=P=void 0,m?.removeFromParent(),m?.geometry.dispose(),m?.material.dispose(),m=void 0}}}function ie(x){for(let c=x;c;c=c.parent)if(!c.visible)return!1;return!0}export{re as c};
