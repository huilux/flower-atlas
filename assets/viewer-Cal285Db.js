import{a as e,i as t,n,r,s as i}from"./index-7DANiMCU.js";import{t as a}from"./three-webgl-DlqoJ7q3.js";import{B as o,I as s,J as c,Jt as l,N as u,O as d,P as f,X as p,_ as m,b as h,cn as g,fn as _,g as v,q as y,qt as b,w as x,z as S,zt as C}from"./three-core-CMZwUKQK.js";import{a as w,c as T,d as E,f as ee,i as D,l as O,n as k,o as A,r as j,s as M,t as N,u as P}from"./plant-u2Qr9x73.js";import{_ as F,c as I,d as L,f as R,g as z,h as B,i as V,l as H,m as U,n as W,o as G,p as K,r as q,t as J}from"./geometry-B-_O14v9.js";var te=class{slow=0;fast=0;low=!1;sample(e,t){return this.low?(this.fast=!t&&e<24?this.fast+1:0,this.fast>=180&&(this.low=!1,this.slow=0)):(this.slow=t&&e>=45?this.slow+1:Math.max(0,this.slow-1),this.slow>=6&&(this.low=!0,this.fast=0)),this.low}},ne=class extends v{constructor(e){super(e),this.type=d}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=m.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=m.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=m.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=m.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),f=l.width,p=l.height,h=i(c.subarray(c.pos),f,p),g,_,v;switch(this.type){case x:v=h.length/4;let e=new Float32Array(v*4);for(let t=0;t<v;t++)a(h,t*4,e,t*4);g=e,_=x;break;case d:v=h.length/4;let t=new Uint16Array(v*4);for(let e=0;e<v;e++)o(h,e*4,t,e*4);g=t,_=d;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:f,height:p,data:g,header:l.string,gamma:l.gamma,exposure:l.exposure,type:_,colorSpace:s,minFilter:u,magFilter:u,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function re(e){let t=new J,n=L(e.color);if(e.shape===`snow`)t.grid(24,3,q.Fallen,0,0,(e,t)=>{let r=e*V,i=t*(.34+.24*Math.cos(r*6));return{p:F(Math.cos(r)*i,.03*Math.sin(r*3)*t,Math.sin(r)*i),tint:n}});else if(e.shape===`floret`)for(let e=0;e<4;e++){let r=e*Math.PI/2;t.grid(3,3,q.Fallen,e,0,(e,t)=>{let i=(e-.5)*Math.sin(t*Math.PI)*.36,a=.08+t*.56;return{p:K(r,a,.12*t*t).add(K(r+Math.PI/2,i)),tint:n}})}else t.grid(5,5,q.Fallen,0,0,(e,t)=>({p:F((e-.5)*Math.sin(t*Math.PI)**.51*.57,.18*t*t,t-.5),tint:n}));return t}function ie(e,t,n){let r=U(2084+e.length*17),i=F(t.rootView.point.x,t.ground,t.rootView.point.z),{radius:a,height:o,shallow:s}=n,c=L(n.glaze),l=c.clone().lerp(L(0xf5efe0),.28),u=L(s?2639680:2958364),d=new J;d.grid(44,10,q.Stone,1,0,(e,t)=>{let n=e*V,r,i,s=c;if(t<.58){let e=t/.58;r=a*(.86+.16*Math.sin(e*Math.PI*.62)),i=e*o,s=c.clone().lerp(l,e*.45)}else if(t<.74){let e=(t-.58)/.16;r=a*(1.02-.07*e),i=o+.035*Math.sin(e*Math.PI),s=l}else{let e=(t-.74)/.26;r=a*.95*(1-e*.96),i=o*(.72-.12*e),s=u}return{p:K(n,r,i),tint:s,occlusion:.45+.55*Math.min(1,i/o)}});let f=new J;for(let e=0;e<3;e++){let t=r(.16,.34),n=K(r(0,V),r(.06,.32),t*.34),i=s?L(0xcfc8b7).lerp(L(9280399),r()):L(5790546).lerp(L(0x9a8f7c),r());f.oval(n,F(t*1.15,t*.46,t*.92),i,q.Stone,10,z,e)}let p=Array.from({length:s?26:12},(e,t)=>({base:i.clone().add(K(t*2.39996+r(-.2,.2),r(.42,a*.8),o*.52)),axis:z,size:r(.55,1.15),spin:r(0,V),openness:1,id:-t-1})),m=Array.from({length:6},(e,t)=>({base:i.clone().add(K(r(0,V),a+r(.55,2.2),.01)),axis:z,size:r(.55,1.05),spin:r(0,V),openness:1,id:-100-t}));return[{geo:d.finish(),items:[{base:i,axis:z,size:1,spin:0,openness:1,id:-1}]},{geo:f.finish(),items:[...p,...m]}]}function ae(n,r){let i=t(n);if(i.biome===`indoor`&&i.pot)return ie(n,r,i.pot);let a=e(n),o=i.habitatScale??Math.max(1,r.whole.height/17),s=U(1610),c=r.whole.point.clone().setY(r.ground);function l(e,t,n,r){return Array.from({length:e},(e,i)=>({base:c.clone().add(K(s(0,V),o*s(t,n),-o*.018)),axis:z,size:r*o*s(.49,1.61),spin:s(0,V),openness:1,id:-i-1}))}let u=new J;for(let e=0;e<14;e++){let e=s(0,V),t=s(.31,.97),n=s(.14,.45),r=K(e,s(.033,.21)),i=L(2442267).lerp(L(0xa6ae44),s());u.grid(1,3,q.Grass,e,0,(a,o)=>({p:r.clone().add(K(e,o*o*n,t*o)).add(K(e+Math.PI/2,(a-.5)*.053*(1.02-o))),tint:i,occlusion:.2+.8*o}))}let d=new J;for(let e=0;e<4;e++){let t=s(.21,.48),n=K(s(0,V),s(.09,.83),.05),r=L(3423279).lerp(L(7760212),s());d.oval(n,F(t,.56*t,t*.78),r,q.Stone,12,z,e)}let f=[{geo:u.finish(),items:l(a?108:i.grassCount??1250,a?7.6:.17,15,a?1.75:.41)},{geo:d.finish(),items:l(a?17:24,a?8.21:2.6,16,a?1.24:.62)}];if(i.fall){let e=re(i.fall),t=l(i.fall.count,.25,5.6,i.fall.size),n=Math.min(34,Math.max(12,r.whole.height*1.1));if(t.forEach(e=>{e.base.y=s(r.ground+.6,r.ground+n)}),f.push({geo:e.finish(),items:t,fall:`air`}),i.fall.carpet>0){let t=l(i.fall.carpet,.46,4.4,i.fall.size*.92);t.forEach(e=>{e.base.y=r.ground+.028});let n=e.finish(),a=n.getAttribute(`form`);for(let e=0;e<a.count;e++)a.setX(e,q.Petal);f.push({geo:n,items:t,fall:`ground`})}}return f}var Y=`varying vec2 tex;
void main() {
  tex = uv;
  gl_Position = vec4(position.xy, 1., 1.);
}
`,X=`uniform sampler2D image, depths;
uniform float nearClip, farClip, distanceToFocus, aperture, vignette;
uniform vec2 pixel;
varying vec2 tex;

float at(vec2 coord) {
  float z = texture2D(depths, coord).x;
  return (nearClip * farClip) / (farClip - z * (farClip - nearClip));
}
float circle(float distanceZ) {
  return min(1.2, max(0., abs(1. - distanceToFocus / distanceZ) - .105));
}
`,oe={morning:[[.61,.79,.19],[1.69,1.38,1.09],[.31,.337,.39]],day:[[-.38,.93,.46],[1.37,1.26,1.14],[.43,.49,.57]],dusk:[[.82,.35,-.45],[1.55,.639,.25],[.35,.254,.271]],night:[[-.73,.67,-.2],[.151,.205,.359],[.057,.09,.169]],studio:[[-.54,.76,.7],[.97,.95,.91],[.59,.62,.62]]};function Z(e){return new _(e,e,{depthTexture:new h(e,e)})}var se=class{canvas;renderer;lens=new T;scene=new b;composite=new b;lightCamera=new y(-1,1,1,-1,.1,30);screen=new p(2,2);sceneBuffer=Z(2);field=new _(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:f});pickBuffer=new _(1,1);lightBuffer=Z(512);pondBuffer=new _(1,1);reflected=new c;planeTransform=new S;params=D();optics={image:{value:this.sceneBuffer.texture},depths:{value:this.sceneBuffer.depthTexture},aperture:{value:0},distanceToFocus:{value:5},vignette:{value:.51},nearClip:{value:.02},farClip:{value:220},pixel:{value:new g}};backdrop=new o(this.screen,new l({uniforms:this.params,vertexShader:Y,fragmentShader:j+`varying vec2 tex;
uniform mat4 rayMatrix, mainVP;
uniform float ground, depthAmount, clockTime, scenery, extent, winter, skyLift;
uniform bool pond, waterReflection, indoor;
uniform sampler2D mirror;
uniform vec3 origin;

float spores(vec2 uv, float scale) {
  vec2 p = uv * scale;
  float seed = hash(floor(p));
  vec2 f = fract(p) - vec2(.32 + .38 * seed, .47 + .11 * cos(seed * 73.));
  return smoothstep(.72,.99,seed) * (1.-smoothstep(.14,.37,length(f * vec2(1.,1.38))));
}

float ripples(vec2 p) {
  return .06 * sin(length(p + vec2(1.3,2.1))*14. - clockTime * 1.5) * exp(-.26 * length(p)) +
    .63 * noise(p * 1.67 + vec2(clockTime * .21, .18)) +
    .27 * noise(p * vec2(1.4, 6.) - clockTime * .18);
}

void main() {
  vec4 point = rayMatrix * vec4(tex * 2. - 1., 1., 1.);
  vec3 dir = normalize(point.xyz / point.w - cameraPosition);
  gl_FragDepth = 1.;
  if (studio > .5) {
    float glow = exp(-2.4 * dot(tex - vec2(.55,.55),tex - vec2(.55,.55)));
    vec3 gray = mix(vec3(.082,.116,.104), vec3(.52,.53,.465), glow);
    gl_FragColor = vec4(gray * (.6 + .31 * exposure),1.);
    return;
  }

  vec3 horizon = dir;
  horizon.y = dir.y * (.97 - .28 * scenery) + .105 * scenery;
  horizon = normalize(horizon);
  float mip = .25 + 1.96 * depthAmount * scenery;
  vec3 radianceColor = environment(horizon, mip);
  float intensity = dot(radianceColor, vec3(.24,.7,.06));
  vec3 green = vec3(.34,.78,.66);
  vec3 garden = radianceColor * mix(green, vec3(.92,1.,1.), smoothstep(.2,1.,intensity));
  if (winter > .01) {
    vec3 cold = vec3(.73,.84,.94) * intensity + vec3(.047,.071,.098);
    garden = mix(garden, cold, .65 * winter);
  }
  vec3 sky;
  if (indoor) {
    // Diffused East-Asian sunlit paper window & quiet celadon interior wall.
    float windowGlow = pow(max(0., dot(horizon, normalize(vec3(sunDir.x, max(.25, sunDir.y), sunDir.z)))), 3.2);
    vec3 wall = mix(vec3(.075,.118,.102), vec3(.24,.28,.24), smoothstep(-.35, .55, horizon.y));
    vec3 pane = mix(wall, radianceColor * vec3(.65,.72,.68), .22);
    sky = (pane * (ambient * 1.15 + sunlight * .18) + sunlight * vec3(.42,.40,.35) * windowGlow * .55);
    vec2 angle = spherical(horizon) * vec2(2., 1.);
    float dust = spores(angle + vec2(clockTime * .001, 0.), 64.) * .22;
    sky += sunlight * dust * depthAmount * scenery;
  } else {
    sky = (garden * .36 + vec3(.004,.017,.013)) * (ambient * 1.32 + sunlight * skyLift);
    vec2 angle = spherical(horizon) * vec2(2., 1.);
    float bokeh = (spores(angle, 41.) * .38 + spores(angle, 69.) * .82 +
       spores(angle, 134.) * .26) * (.095 + .41 * smoothstep(.06,.8,intensity));
    sky *= mix(vec3(1.), vec3(.62,.93,.81), scenery);
    sky += sunlight * bokeh * depthAmount * scenery;
    sky += sunlight * (.24 * pow(max(0., dot(horizon, sunDir)), 5.));
    float sun = pow(max(0., dot(horizon, normalize(vec3(sunDir.x*.55,sunDir.y*.51,-.94)))), 12.);
    float opening = noise(angle * 35. + 54.32) * .56 + noise(angle * 83.83) * .44;
    sky += sun * sunlight * (.09 + .45 * smoothstep(.44,.75,opening));
  }
  float focusLayer = 0.;
  vec4 reflectedPlant = vec4(0.);
  vec3 color = sky;
  float t = (ground - cameraPosition.y) / min(dir.y,-.00001);
  if (dir.y < -.00001 && t > 0.) {
    vec3 groundPoint = cameraPosition + dir * t;
    float radius = length(groundPoint.xz - origin.xz);
    float fade = smoothstep(.3 * extent, extent, radius);
    vec3 groundColor;
    if (pond) {
      vec2 p = groundPoint.xz;
      float ripple = ripples(p);
      vec3 N = normalize(vec3(.33*(ripples(p+vec2(.06,0.))-ripple),1.,.32*(ripples(p+vec2(0.,.06))-ripple)));
      vec3 reflected = reflect(dir, N);
      vec3 around = environment(reflected, 1.6);
      if (waterReflection) {
        vec2 displacement = vec2(N.x + N.z*.58, N.z * .59) * .139;
        vec4 reflectedImage = texture2D(mirror, tex + displacement);
        float grazing = pow(1. - clamp(dot(-dir,N),0.,1.), 2.);
        reflectedPlant = vec4(reflectedImage.rgb * vec3(.78, .91, .91),
                              reflectedImage.a * (.38 + .43 * grazing) * (1. - fade));
      }
      float glitter = pow(max(dot(reflected, sunDir),0.), 215.);
      groundColor = mix(vec3(.014,.096,.082), around*.67,
        .13+.72*pow(clamp(1.-dot(-dir,N),0.,1.),2.)) * (ambient * 1.93 + sunlight*.39);
      groundColor += sunlight * (glitter * 1.4 + max(0.,ripple)*.018);
    } else if (indoor) {
      // Warm walnut-cedar windowsill / honed tabletop with subtle grain and satin sheen.
      vec2 p = groundPoint.xz;
      float grain = noise(vec2(p.x * .42, p.y * 5.8)) * .62 + noise(vec2(p.x * 1.6, p.y * 18.)) * .38;
      vec3 wood = mix(vec3(.095,.068,.046), vec3(.185,.135,.092), smoothstep(.2, .85, grain));
      vec3 V = normalize(-dir);
      vec3 H = normalize(V + sunDir);
      float sheen = pow(max(0., H.y), 38.) * .16;
      groundColor = wood * (ambient * 1.15 + sunlight * .52) + sunlight * sheen;
    } else {
      vec2 p = groundPoint.xz;
      float moss = noise(p * .64) * .46 + noise(p * 1.3) * .18 +
        noise(p * 8.1) * .18 + noise(p * 72.) * .18;
      vec3 turf = mix(vec3(.028,.033,.011), vec3(.072,.16,.025), smoothstep(.23,.91,moss));
      if (winter > .01) {
        float frost = smoothstep(.29, .55, moss + .12 * noise(p * .34)) * winter;
        turf = mix(turf, vec3(.67,.77,.86), frost);
      }
      float under = smoothstep(.15,extent*.44,radius);
      groundColor = turf * (ambient + sunlight * (.14 + under*.64));
    }
    float shadow = visibility(groundPoint,1.).x;
    groundColor *= mix(.42,1.,shadow);
    color = mix(groundColor,sky,fade);
    focusLayer = 1. - fade;
    if (fade < 1.) {
      vec4 clip = mainVP * vec4(groundPoint, 1.);
      gl_FragDepth = mix(clamp(clip.z / clip.w * .5 + .5, .0, 1.),1.,fade);
    }
  }
  vec3 developed = mix(develop(color), reflectedPlant.rgb, reflectedPlant.a);
  developed = mix(developed, indoor ? vec3(.058, .086, .076) : vec3(.036, .102, .089), .16 * scenery);
  gl_FragColor = vec4(developed, focusLayer);
}
`}));prefilter=new l({uniforms:this.optics,vertexShader:Y,fragmentShader:X+`// Pack the out-of-focus energy and its support together, so downsampling
// cannot carry the silhouette of a sharp subject out into the background.
void main() {
  vec4 field = vec4(0.);
  for (int i = 0; i < 4; i++) {
    vec2 corner = vec2(i % 2, i / 2) - .5;
    vec2 uv = tex + corner * pixel;
    float support = smoothstep(.65, 3.8, aperture * circle(at(uv)));
    vec3 color = texture2D(image, uv).rgb;
    field += vec4(color*color,1.) * support;
  }
  gl_FragColor = field * .25;
}
`,depthTest:!1,depthWrite:!1});pass=new o(this.screen,new l({uniforms:{...this.optics,field:{value:this.field.texture}},vertexShader:Y,fragmentShader:X+`uniform sampler2D field;
void main() {
  float z = at(tex);
  vec4 source = texture2D(image, tex);
  vec3 color = source.rgb;
  float blur = circle(z) * aperture * mix(.68, 1., source.a);
  if (blur > .65) {
    float lod = max(0., log2(blur * .21));
    vec2 angle = vec2(0., 1.);
    vec4 sum = textureLod(field,tex,lod);
    for (int i = 0; i < TAPS; i++) {
      angle = mat2(-.7373689,.6754903,-.6754903,-.7373689) * angle;
      vec2 coord = tex + sqrt((float(i)+.4)/float(TAPS)) * angle * pixel * blur;
      vec4 frag = textureLod(field, coord, lod);
      sum += frag * (.54 + dot(frag.rgb, vec3(.51,.81,.36)));
    }
    if (sum.a > .03) color = mix(color, sqrt(sum.rgb / sum.a), smoothstep(.65, 3., blur));
  }
  if (blur < 1.8 && z < 100.) {
    // Narrow, warm contact shadows at the junctions of overlapping petals.
    vec2 angle = vec2(1.,0.);
    float cavity = 0.;
    for (int i = 1; i <= 12; i++) {
      angle = mat2(-.7373689,.6754903,-.6754903,-.7373689) * angle;
      float radius = float(i) * .00155;
      float dz = 1. - at(tex + radius * angle * vec2(pixel.x / pixel.y, 1.)) / z;
      cavity += smoothstep(.1 * radius, 1.2 * radius, dz) * (1. - smoothstep(.025,.103,dz));
    }
    color *= 1. - vec3(.038,.052,.049) * cavity;
  }
  vec2 pos = (tex - .5) * vec2(1.06,1.);
  color *= 1. - dot(pos, pos) * vignette;
  color += (fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.011;
  gl_FragColor = vec4(color,1.);
}
`,defines:{TAPS:20},depthTest:!1,depthWrite:!1}));materials=[];batches=[];hero;foliage;stems;roots;others=[];habitat=[];currentSky;disposed=!1;selected=-1;plant;flower;state;ready=Promise.resolve();clock=0;width=1;height=1;low=!1;adaptiveLow=!1;constructor(e){this.canvas=e,this.renderer=new a({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),this.backdrop.frustumCulled=!1,this.backdrop.renderOrder=-4,this.pass.frustumCulled=!1,this.scene.add(this.backdrop),this.composite.add(this.pass)}async lightMap(e){this.currentSky=e;let t=this.params;t.hasSky.value=0;try{let n=await new ne().loadAsync(i(`light/${e}.hdr`));if(this.disposed||this.currentSky!==e){n.dispose();return}let r=this.renderer.getContext(),a=!!(r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`));n.generateMipmaps=a,n.minFilter=a?f:u,n.magFilter=u,n.wrapS=C,t.radiance.value?.dispose(),t.radiance.value=n,t.hasSky.value=1}catch(e){console.warn(`环境光贴图加载失败，已启用渐变天空。`,e)}}add(e,t=[H],n=!1,r=!1){let i={},a=this.state.species;a===`cherry`&&(i.CHERRY=1),n&&(i.COROLLA=1),n&&a===`orchid`&&(i.ORCHID=1),r&&(i.SECONDARY=1),a===`sunflower`&&e===this.plant?.stems&&(i.SUNFLOWER_STEM=1),e.getAttribute(`fruitP`)&&(a===`sunflower`?(i.SUNFLOWER_HEAD=1,i.FLORET_TUBE=W.Tube,i.FLORET_STYLE=W.Style):a===`lotus`?i.LOTUS_POD=1:(a===`tulip`||a===`lily`)&&(i.CAPSULE=1));let o={defines:i,uniforms:this.params,side:2,vertexShader:k},s=new l({...o,fragmentShader:j+N}),c=new l({...o,colorWrite:!1,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`}),u=G(e,s,t);return this.materials.push(s,c),this.batches.push({object:u,shader:s,shadow:c}),this.scene.add(u),u}clearModel(){for(let{object:e}of this.batches)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.materials.forEach(e=>e.dispose()),this.foliage=void 0,this.batches=[],this.materials=[],this.others=[],this.selected=-1}populate(e){this.clearModel();let{species:t,variety:n}=this.state;this.plant=e.plant(n);let{flowers:r,stems:i,roots:a}=this.plant;this.stems=this.add(i),this.roots=this.add(a),this.habitat=ae(t,this.plant).map(e=>({object:this.add(e.geo,e.items),fall:e.fall})),this.flower=e.bloom(n,`close`),this.hero=this.add(this.flower.shape,[r[0]],!0);let o=r.length>60?15:5,s=r.slice(0,o);this.others.push(this.add(e.bloom(n,`near`).shape,s,!0,!0)),r.length>o&&this.others.push(this.add(e.bloom(n,`far`).shape,r.slice(o),!0,!0))}selectFlower(e){if(!this.plant||!this.hero)return;this.selected=e;let t=this.plant.flowers[e]??this.plant.flowers[0];R(this.hero,[t]);let[n,r]=this.others;if(r){let e=this.plant.flowers.map(e=>({item:e,distance:e.base.distanceToSquared(t.base)})).sort((e,t)=>e.distance-t.distance).map(e=>e.item);R(n,e.slice(0,n.count)),R(r,e.slice(n.count))}}setState(e,n=!0){let r=this.state;if(this.state=e,!r||r.species!==e.species||r.variety!==e.variety){let n=t(e.species).sky,i=this.currentSky===n?Promise.resolve():this.lightMap(n),a=A(e.species);if(this.params.otherProgress.value=1,a)this.populate(a),this.selectFlower(e.selected),this.reframe(!1),this.ready=i;else{this.clearModel(),this.plant=void 0,this.flower=void 0;let t=Promise.all([M(e.species),i]).then(([e])=>{this.disposed||this.ready!==t||(this.populate(e),this.selectFlower(this.state.selected),this.reframe(!1),this.resize(this.width,this.height))});this.ready=t}r&&r.quality===e.quality||this.resize(this.width,this.height)}else e.single&&!r.single&&!r.tour&&(this.params.otherProgress.value=r.bloom),e.photographing&&!r?.photographing&&this.lens.stop(),this.plant&&this.selected!==e.selected&&this.selectFlower(e.selected),this.plant&&(r.tour!==e.tour||r.view!==e.view||r.selected!==e.selected||r.leaf!==e.leaf||r.petal!==e.petal||r.section!==e.section||r.info!==e.info)&&this.reframe(n),r.quality!==e.quality&&this.resize(this.width,this.height)}reframe(e=!0){this.plant&&this.flower&&this.lens.aim(P(this.state,this.plant,this.flower,this.width/this.height),e)}resize(e,t,n=!1){let{quality:r}=this.state;this.width=Math.max(e,1),this.height=Math.max(t,1);let i=Math.min(e,t)<560;this.low=!n&&(r===`low`||r===`auto`&&(this.adaptiveLow||i&&navigator.hardwareConcurrency<=4));let a=n||r===`high`,o=this.low?62e4:a?45e5:205e4,s=n?1:Math.min(Math.max(1,devicePixelRatio),this.low?1:a||i?2:1.5,Math.sqrt(o/(e*t))),c=Math.max(1,Math.round(this.width*s)),l=Math.max(1,Math.round(this.height*s));this.renderer.setSize(c,l,!1);let u=Math.min(this.renderer.capabilities.maxSamples,c*l>45e5?2:4),d=Math.min(u,this.low?0:a?4:2);d!==this.sceneBuffer.samples&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=d),this.sceneBuffer.setSize(c,l),this.field.setSize(Math.ceil(c/2),Math.ceil(l/2));let f=this.low?640:a?2048:1280;this.lightBuffer.setSize(f,f),this.params.shadowUnit.value=1/f,this.params.shadowDepth.value=this.lightBuffer.depthTexture,this.optics.pixel.value.set(1/c,1/l);let p=this.low?10:a?36:21;p!==this.pass.material.defines.TAPS&&(this.pass.material.defines.TAPS=p,this.pass.material.needsUpdate=!0)}adjust(){if(!this.plant||!this.flower)return;let{species:n,view:r,section:i,light:a,intensity:o,azimuth:s,focus:c,depth:l}=this.state,u=this.params,d=this.lens.camera,f=r===`structure`,p=f&&i===`roots`,m=n===`cherry`&&this.state.wilt!==void 0,h=m&&(this.state.wilt??0)>0;if(h&&!this.foliage&&this.plant.springFoliage){let{geo:e,items:t}=this.plant.springFoliage();this.foliage=this.add(e,t)}this.foliage&&(this.foliage.visible=h),this.hero.visible=!p,this.stems.visible=!f||p,this.roots.visible=p,this.others.forEach(e=>{e.visible=!f});let g=t(n);this.habitat.forEach(({object:e,fall:t})=>{e.visible=!f&&a!==`studio`&&!(m&&t)&&(g.biome===`indoor`||t===`air`||this.lens.pose.height>4.3||this.lens.pose.pitch>.76)});let[_,v,y]=oe[a];u.sunDir.value.fromArray(_).normalize().applyAxisAngle(z,s*Math.PI/180),u.sunlight.value.fromArray(v),u.ambient.value.fromArray(y),u.exposure.value=o,u.habitatYaw.value=g.yaw,u.winter.value=g.frost??0,u.indoor.value=g.biome===`indoor`,u.skyLift.value=g.skyLift??.28,u.extent.value=g.extent??Math.max(19,this.plant.whole.height*1.1),w(u,g,this.state.variety),u.pond.value=e(n),u.studio.value=+(a===`studio`||f),u.clockTime.value=this.clock,u.breeze.value=+(this.state.wind&&!f),u.haze.value=r===`plant`||f?.002:.014,u.ground.value=this.plant.ground,u.origin.value.copy(this.plant.whole.point),u.progress.value=this.state.bloom,u.wilt.value=this.state.wilt??-1,u.isolate.value=+this.state.single,u.chosen.value=this.selected,u.chosenPetal.value=this.state.petal,u.inspection.value=f?{spread:1,petal:2,heart:3,roots:0}[i]:0;let b=g.innerReserve?g.innerReserve(this.state.variety,this.flower.petals):0;u.peelCount.value=this.flower.petals-b,u.spread.value=+(f&&i===`spread`);let x=u.sunflowerNeck.value;x.x=n===`sunflower`?1.08*B((u.wilt.value-.33)/.67):0;let S=this.lens.pose.point;if(x.x>0){let e=Math.cos(x.x),t=Math.sin(x.x),n=x.y*(1-e)+x.z*t,r=x.z*(1-e)-x.y*t;S=S.clone(),S.y+=n,S.z+=r,d.position.y+=n,d.position.z+=r,d.updateMatrixWorld()}u.rayMatrix.value.multiplyMatrices(d.matrixWorld,d.projectionMatrixInverse),u.mainVP.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let C=this.lens;u.depthAmount.value=l,u.scenery.value=Math.min(1,4/this.lens.pose.height),this.optics.nearClip.value=d.near,this.optics.farClip.value=d.far,this.optics.aperture.value=f?0:l*this.sceneBuffer.height*(r===`plant`?.017:.043),this.optics.distanceToFocus.value=Math.max(.1,C.distance+C.pose.focus+C.distance*c);let T=this.lightCamera,E=Math.max(1.62,C.pose.height*.94);T.position.copy(S).addScaledVector(u.sunDir.value,E*2.5),T.lookAt(S),T.left=T.bottom=-E,T.top=T.right=E,T.far=E*5,T.updateProjectionMatrix(),T.updateMatrixWorld(),u.shadowRange.value=T.far-T.near,u.shadowVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)}drawPond(){if(!this.plant)return;let{renderer:t,pondBuffer:n,params:r,state:i}=this,a=this.lens.camera;if(r.waterReflection.value=e(i.species)&&!this.low&&!r.studio.value&&a.position.y>this.plant.ground,!r.waterReflection.value)return;let o=i.quality===`high`?.65:.46;n.setSize(Math.max(1,Math.round(this.sceneBuffer.width*o)),Math.max(1,Math.round(this.sceneBuffer.height*o)));let s=this.planeTransform.makeScale(1,-1,1).setPosition(0,2*this.plant.ground,0),c=this.reflected;c.matrixAutoUpdate=c.matrixWorldAutoUpdate=!1,c.matrixWorld.multiplyMatrices(s,a.matrixWorld),c.matrixWorldInverse.multiplyMatrices(a.matrixWorldInverse,s),c.projectionMatrix.copy(a.projectionMatrix),r.reflecting.value=!0,t.setRenderTarget(n),t.setClearAlpha(0),t.render(this.scene,c),t.setClearAlpha(1),r.reflecting.value=!1,r.mirror.value=n.texture}prepare(e){let{roam:t,view:n,photographing:r}=this.state;this.lens.update(this.width,this.height,e,this.clock,t&&n!==`structure`&&!r),this.adjust()}render(e,t=0){if(!this.plant||!this.flower)return;this.state.paused||(this.clock+=t),this.prepare(e);let{renderer:n,scene:r}=this;this.backdrop.visible=!1;for(let e of this.batches)e.object.material=e.shadow;n.setRenderTarget(this.lightBuffer),n.render(r,this.lightCamera);for(let e of this.batches)e.object.material=e.shader;this.drawPond(),this.backdrop.visible=!0,n.setRenderTarget(this.sceneBuffer),n.render(r,this.lens.camera),this.optics.aperture.value>0&&(n.setRenderTarget(this.field),this.composite.overrideMaterial=this.prefilter,n.render(this.composite,this.lens.camera),this.composite.overrideMaterial=null),n.setRenderTarget(null),n.render(this.composite,this.lens.camera)}pick(e,t){if(!this.plant||!this.flower)return{};this.prepare(performance.now());let n=this.lens.camera.clone(),{offsetX:r=0,offsetY:i=0}=n.view??{},a=this.state.view===`plant`?this.width<620?9:6:2,o=a*2+1;this.pickBuffer.setSize(o,o),n.setViewOffset(this.width,this.height,e+r-a,t+i-a,o,o);let s=new Uint8Array(4*o*o);this.params.picking.value=!0,this.backdrop.visible=!1;try{this.renderer.setRenderTarget(this.pickBuffer),this.renderer.render(this.scene,n),this.renderer.readRenderTargetPixels(this.pickBuffer,0,0,o,o,s)}finally{this.params.picking.value=!1,this.backdrop.visible=!0,this.renderer.setRenderTarget(null)}let c=0,l=0,u=1/0;for(let e=0;e<o*o;e++){let t=s[4*e]+256*s[4*e+1];if(t===0)continue;let n=(e%o-a)**2+(Math.floor(e/o)-a)**2;n<=a**2&&n<u&&(c=t,u=n,l=s[4*e+2])}return c>=32768&&c-32768<this.plant.leaves.length?{leaf:c-32768}:c&&c<=this.plant.flowers.length?{flower:c-1,petal:l}:{}}labelPoints(){if(!this.plant||!this.flower)return[];if(this.state.tour){let e=ee(this.state.tour,this.plant,this.flower).project(this.lens.camera);return Math.abs(e.z)>1||Math.abs(e.x)>1||Math.abs(e.y)>1?[]:[{name:this.state.tour.label,x:(e.x+1)*this.width*.5,y:(1-e.y)*this.height*.5}]}let e=I(this.plant.flowers[this.selected]);return this.flower.labels.map(({name:t,point:n})=>{let r=n.clone().applyMatrix4(e).project(this.lens.camera);return{name:t,x:(r.x+1)*this.width*.5,y:(1-r.y)*this.height*.5}})}dispose(){this.disposed=!0,this.clearModel(),this.params.radiance.value?.dispose(),this.screen.dispose(),this.backdrop.material.dispose(),this.pass.material.dispose(),this.prefilter.dispose(),this.field.dispose(),this.pondBuffer.dispose(),this.lightBuffer.dispose(),this.sceneBuffer.dispose(),this.pickBuffer.dispose(),this.renderer.dispose()}},Q=([e,t])=>Math.hypot(e.x-t.x,e.y-t.y),$=([e,t])=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),ce=class{canvas;eventsOut;garden;contacts=new Map;events=new AbortController;observer;start;drag=!1;lastTime=0;animation=0;dirty=!0;visible=!0;budget=new te;waited=!1;reported=!1;reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches;gone=!1;loading=!1;sync;syncTime=0;restore;tourReturn;constructor(e,t,n,r=!0){this.canvas=e,this.eventsOut=n,this.visible=r,this.garden=new se(e),this.syncState(t),this.size();let i={signal:this.events.signal};e.addEventListener(`pointerdown`,this.down,i),e.addEventListener(`pointermove`,this.move,i),e.addEventListener(`pointerup`,this.up,i),e.addEventListener(`pointercancel`,this.cancel,i),e.addEventListener(`contextmenu`,e=>e.preventDefault(),i),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(Math.max(-.4,Math.min(.4,e.deltaY*.0012))))},{...i,passive:!1}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.gone=!0,this.eventsOut.lost()},i),document.addEventListener(`visibilitychange`,this.invalidate,i),this.observer=new ResizeObserver(this.size),this.observer.observe(e)}get canTour(){return!!(this.garden.plant&&this.garden.flower?.landmarks)}syncState(e,t,n){let r=this.garden.state;if(t&&this.canTour){if(!r.tour){let t=this.garden.lens;this.tourReturn={state:e,idle:t.idle,pose:O(t.pose),aspect:this.garden.width/this.garden.height}}this.garden.setState({...e,tour:t,view:t.view,selected:0,single:!1,...n??{bloom:1},focus:0,paused:!0,wind:!1,roam:!1},!this.reduced),this.invalidate();return}if(r?.tour){let t=this.tourReturn;if(this.tourReturn=void 0,t?.state===e){this.garden.setState(e,!1);let{lens:n,plant:r,flower:i,width:a,height:o}=this.garden,s=r&&i&&a/o!==t.aspect?E(t.pose,P(e,r,i,t.aspect),n.pose):t.pose;n.aim(s,!this.reduced,!t.idle),this.invalidate();return}}let i=!r||r.species!==e.species;if(i&&(this.restore=void 0),!i&&this.garden.plant&&!r.tour&&r.view===`plant`&&e.view!==`plant`&&(this.restore=O(this.garden.lens.pose)),this.garden.setState(e,!this.reduced),!i&&!r.tour&&e.view===`plant`&&r.view!==`plant`&&this.restore&&(this.garden.lens.aim(this.restore,!this.reduced,!0),this.restore=void 0),i||this.loading&&r.variety!==e.variety){let t=this.garden.ready;this.loading=!0,this.reported=!1,t.then(()=>{this.gone||this.garden.ready!==t||(this.loading=!1,this.invalidate())}).catch(n=>{this.gone||this.garden.ready!==t||(console.error(`花卉模型加载失败`,n),this.loading=!1,this.reported=!0,this.eventsOut.ready(),this.eventsOut.loadError?.(e.species))})}this.invalidate()}setVisible(e){this.visible=e,e?this.invalidate():this.animation&&=(cancelAnimationFrame(this.animation),0)}enqueue(){!this.animation&&!this.gone&&this.visible&&!document.hidden&&(this.animation=requestAnimationFrame(this.tick))}invalidate=()=>{this.dirty=!0,this.enqueue()};size=()=>{let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.garden.resize(e,t),this.garden.reframe(!1),this.restore=void 0,this.invalidate())};tick=n=>{if(this.animation=0,this.gone||!this.visible||document.hidden)return;let{lens:r,state:i,renderer:a}=this.garden,o=n-this.lastTime,s=!i.paused&&i.view!==`structure`&&(i.wind||i.roam&&r.idle||!!t(i.species).fall||e(i.species));(s||r.animating)&&this.enqueue();let c=a.getContext();if(!c.isContextLost()){if(this.sync){let e=c.clientWaitSync(this.sync,0,0);if(e===c.TIMEOUT_EXPIRED&&n-this.syncTime<1500){o>=30&&(this.waited=!0),this.enqueue();return}if(c.deleteSync(this.sync),this.sync=null,i.quality===`auto`&&e!==c.WAIT_FAILED&&o<1500){let e=this.budget.sample(o,this.waited);e!==this.garden.adaptiveLow&&(this.garden.adaptiveLow=e,this.garden.resize(this.garden.width,this.garden.height),this.dirty=!0)}this.waited=!1}this.garden.plant?!this.dirty&&!r.animating&&(!s||o<32)||(this.garden.render(n,Math.min(o,110)/1e3),typeof c.fenceSync==`function`&&(this.sync=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0),this.syncTime=n),this.lastTime=n,this.dirty=!1,!this.loading&&!this.reported&&(this.eventsOut.ready(),this.reported=!0),(i.tour&&i.wilt===void 0||i.view===`structure`&&i.section===`spread`)&&this.eventsOut.project(this.garden.labelPoints())):this.loading&&this.enqueue()}};down=e=>{(e.button===0||e.button===2)&&(this.canvas.setPointerCapture(e.pointerId),this.garden.lens.stop(),this.start={x:e.clientX,y:e.clientY},this.contacts.set(e.pointerId,this.start),this.drag=this.contacts.size>1||e.button===2)};move=e=>{let t=this.contacts.get(e.pointerId);if(!t||!this.start||!this.drag&&Math.hypot(e.clientX-this.start.x,e.clientY-this.start.y)<5)return;this.drag=!0;let n=[...this.contacts.values()];this.contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});let r=this.garden.lens;if(n.length>=2){let e=[...this.contacts.values()],t=$(n),i=$(e);r.zoom(Q(n)/Math.max(1,Q(e))),r.pan(i.x-t.x,i.y-t.y,this.garden.height)}else e.shiftKey||e.buttons===2?r.pan(e.clientX-t.x,e.clientY-t.y,this.garden.height):r.orbit(e.clientX-t.x,e.clientY-t.y);this.invalidate()};cancel=e=>{this.contacts.delete(e.pointerId)};up=e=>{if(this.contacts.delete(e.pointerId)&&!this.drag&&!this.garden.state.tour){let t=this.canvas.getBoundingClientRect();this.eventsOut.tap(this.garden.pick(e.clientX-t.left,e.clientY-t.top))}};reset(){this.garden.reframe(!this.reduced),this.invalidate()}zoom(e){this.garden.lens.zoom(e),this.invalidate()}orbit(e,t){this.garden.lens.orbit(e,t),this.invalidate()}async photo(e){let t=this.garden,{width:i,height:a}=t,o=2560/Math.max(i,a),s=e?.width??Math.round(i*o),c=e?.height??Math.round(a*o),l=Math.min(1,i/a/(s/c)),u=t.lens.pose?.height;try{return t.lens.pose&&(t.lens.pose.height=u*l),t.resize(s,c,!0),t.render(performance.now()),t.renderer.getContext().finish(),e?.stamp?await r(this.canvas,s,c,e.stamp):await n(this.canvas)}finally{t.lens.pose&&u!==void 0&&(t.lens.pose.height=u),t.resize(i,a),this.invalidate()}}captureStream(e=30){return typeof this.canvas.captureStream==`function`?this.canvas.captureStream(e):null}dispose(){this.gone=!0,this.events.abort(),cancelAnimationFrame(this.animation),this.observer.disconnect(),this.sync&&this.garden.renderer.getContext().deleteSync(this.sync),this.garden.dispose()}};export{ce as Viewer};