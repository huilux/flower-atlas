import{t as e}from"./three-webgl-DlqoJ7q3.js";import{n as t,t as n}from"./index-DCHWw5cD.js";import{A as r,B as i,C as a,I as o,J as s,Jt as c,N as l,O as u,P as d,X as f,Z as p,_ as m,a as h,b as g,cn as _,fn as v,g as y,k as b,ln as x,q as ee,qt as S,w as C,z as w,zt as T}from"./three-core-CMZwUKQK.js";var te=class{slow=0;fast=0;low=!1;sample(e,t){return this.low?(this.fast=!t&&e<24?this.fast+1:0,this.fast>=180&&(this.low=!1,this.slow=0)):(this.slow=t&&e>50?this.slow+1:Math.max(0,this.slow-1),this.slow>=6&&(this.low=!0,this.fast=0)),this.low}},ne=class extends y{constructor(e){super(e),this.type=u}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},s=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=m.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=m.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=m.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=m.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let d=r(c),f=d.width,p=d.height,h=i(c.subarray(c.pos),f,p),g,_,v;switch(this.type){case C:v=h.length/4;let e=new Float32Array(v*4);for(let t=0;t<v;t++)a(h,t*4,e,t*4);g=e,_=C;break;case u:v=h.length/4;let t=new Uint16Array(v*4);for(let e=0;e<v;e++)s(h,e*4,t,e*4);g=t,_=u;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:f,height:p,data:g,header:d.string,gamma:d.gamma,exposure:d.exposure,type:_,colorSpace:o,minFilter:l,magFilter:l,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},E=(e=0,t=0,n=0)=>new x(e,t,n),D=E(0,1,0),O=2*Math.PI,k=(e,t=1,n=0)=>E(Math.sin(e)*t,n,Math.cos(e)*t),A=(e,t,n)=>e+(t-e)*n,j=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),M=e=>j(e)**2*(3-2*j(e));function N(e){return(t=0,n=1)=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,A(t,n,e/4294967296))}var P=e=>E((e>>16)/255,(e>>8&255)/255,(e&255)/255),F=function(e){return e[e.Stem=0]=`Stem`,e[e.Bark=1]=`Bark`,e[e.Leaf=2]=`Leaf`,e[e.Petal=3]=`Petal`,e[e.Pollen=4]=`Pollen`,e[e.Sepal=5]=`Sepal`,e[e.Drop=6]=`Drop`,e[e.Receptacle=7]=`Receptacle`,e[e.Pad=8]=`Pad`,e[e.Grass=9]=`Grass`,e[e.Stone=10]=`Stone`,e[e.Filament=11]=`Filament`,e[e.Fallen=12]=`Fallen`,e}({}),re={base:E(),axis:D,size:1,spin:0,openness:1,id:-1};function ie({base:e,axis:t,size:n,spin:r}){let i=new p().setFromUnitVectors(D,t).multiply(new p().setFromAxisAngle(D,r));return new w().compose(e,i,E(n,n,n))}var ae=E(),oe=(e,t)=>e.push(t.x,t.y,t.z),I=class{morph;points=[];bud=[];half=[];tint=[];uv=[];form=[];movement=[];indices=[];constructor(e=!1){this.morph=e}grid(e,t,n,r,i,a){let o=this.points.length/3;for(let s=0;s<=t;s++)for(let c=0;c<=e;c++){let l=c/e,u=s/t,d=a(l,u);if(oe(this.points,d.p),this.morph&&(oe(this.bud,d.bud??d.p),oe(this.half,d.half??d.p)),oe(this.tint,d.tint),this.uv.push(l,u),this.form.push(n,d.occlusion??1,r,i),oe(this.movement,d.offset??ae),this.movement.push(d.phase??0),!s||!c)continue;let f=o+s*(e+1)+c,p=f-1,m=f-e-1,h=m-1;this.indices.push(h,p,m,m,p,f)}this.morph&&n===3&&e>=20&&this.sealLamina(o,e,t)}sealLamina(e,t,n){let r=(t+1)*(n+1),i=(n,r)=>e+r*(t+1)+n,a=E(),o=E(),s=E();for(let e=0;e<=n;e++)for(let r=0;r<=t;r++){let c=i(r,e),l=.00185+.003*(1-e/n);for(let u of[this.points,this.bud,this.half])a.fromArray(u,i(Math.min(t,r+1),e)*3),a.sub(s.fromArray(u,i(Math.max(0,r-1),e)*3)),o.fromArray(u,i(r,Math.min(n,e+1))*3),o.sub(s.fromArray(u,i(r,Math.max(0,e-1))*3)),s.fromArray(u,c*3),oe(u,s.addScaledVector(a.cross(o).normalize(),l));for(let[e,t]of[[this.uv,2],[this.form,4],[this.tint,3],[this.movement,4]])for(let n=0;n<t;n++)e.push(e[c*t+n])}let c=this.indices.length;for(let e=c-6*n*t;e<c;e+=3)this.indices.push(this.indices[e]+r,this.indices[e+2]+r,this.indices[e+1]+r);let l=(e,t)=>this.indices.push(e,t,t+r,e,t+r,e+r);for(let e=0;e<t;e++)l(i(e,0),i(e+1,0)),l(i(e+1,n),i(e,n));for(let e=0;e<n;e++)l(i(0,e+1),i(0,e)),l(i(t,e),i(t,e+1))}tube(e,t,n,r=0,i=7,a=0,o=0,s){let c=e.map((t,n)=>e[Math.min(n+1,e.length-1)].clone().sub(e[Math.max(n-1,0)]).normalize()),l=Math.abs(c[0].z)>.9?D.clone():E(0,0,1),u=c.map(e=>(l=l.clone().projectOnPlane(e).normalize(),[l,e.clone().cross(l)]));this.grid(i,e.length-1,r,a,o,(r,i)=>{let a=Math.round((e.length-1)*i),o=typeof t==`number`?t:t(i),c=e[a].clone().addScaledVector(u[a][0],o*Math.cos(O*r)).addScaledVector(u[a][1],o*Math.sin(O*r));return{p:c,tint:n,...s?.(c,i)}})}oval(e,t,n,r,i=8,a=D,o=0,s=0,c){let l=new p().setFromUnitVectors(D,a);this.grid(i,Math.max(3,Math.floor(i*.66)),r,o,s,(r,i)=>{let a=(i-.5)*Math.PI,o=k(r*O,Math.cos(a),Math.sin(a)).multiply(t).applyQuaternion(l).add(e);return{p:o,tint:n,...c?.(o)}})}finish(){let e=new h,t=(e,t=3)=>new a(e,t);e.setIndex(this.indices);let n=(n,r)=>{e.setAttribute(`position`,t(n)),e.deleteAttribute(`normal`),e.computeVertexNormals(),r&&(e.setAttribute(r+`P`,e.getAttribute(`position`)),e.setAttribute(r+`N`,e.getAttribute(`normal`)))};return this.morph&&(n(this.bud,`bud`),n(this.half,`half`)),n(this.points,``),e.setAttribute(`tint`,t(this.tint)),e.setAttribute(`form`,t(this.form,4)),e.setAttribute(`movement`,t(this.movement,4)),e.setAttribute(`uv`,t(this.uv,2)),e}};function se(e,t){let n=e.geometry.getAttribute(`life`);t.forEach((t,r)=>{e.setMatrixAt(r,ie(t)),n.setXY(r,t.id,t.openness)}),n.needsUpdate=!0,e.instanceMatrix.needsUpdate=!0,e.count=t.length}function ce(e,t,n){let i=new r(e,t,n.length);return e.setAttribute(`life`,new b(new Float32Array(n.length*2),2)),se(i,n),i.frustumCulled=!1,i}function L(e,t,n,r){return Array.from({length:r+1},(i,a)=>function(e,t,n,r){return e.clone().multiplyScalar((1-r)**2).addScaledVector(t,2*r*(1-r)).addScaledVector(n,r*r)}(e,t,n,a/r))}var le=Math.tan(36*Math.PI/360);function ue(e,t,n,r){let{species:i,view:a,section:o,info:s,photographing:c}=e,l=r<.93,u=t.flowers[e.selected]??t.flowers[0],d=ie(u),f=a===`portrait`,p=a===`macro`,m=a===`structure`,h=i===`lotus`,g=i===`tulip`,_=i===`hydrangea`,v=g&&!e.variety,y=g&&!p?.43:h&&!e.selected?.5:.83,b=Math.atan2(u.axis.x,u.axis.z),x=Math.asin(u.axis.y),ee=0,S={point:E(0,n.center-(f?.075:0),0).applyMatrix4(d),yaw:f?0:b*((h||g)&&!e.selected?.32:1)+.12,pitch:f?h?.37:.2:j(x*y,-1.38,1.38),height:(p?1.52:f?2.91:3.05)*u.size},C=(p?1.08:2.37)*u.size;if(a===`plant`||a===`leaf`||m&&o===`roots`)S=a===`plant`?t.whole:a===`leaf`?t.leaves[e.leaf]??t.leaves[0]:t.rootView,C=S.height*(a===`plant`?1.15:1.06);else if(m){let t=o===`spread`,r=o===`petal`,i=n.tips[e.petal-1]??n.tip;S.point=(r?i.clone().multiplyScalar(.81):E(0,t?.13:n.center,0)).applyMatrix4(d),S.height=(t?6.16:r?2.25:1.89)*u.size,S.pitch=j(x+(r?.17:t?-.65:.22),-1.38,1.38),S.yaw=b+(r?Math.atan2(i.x,i.z)*.54:.07),C=S.height*(t?.97:.92)}else ee=-.15*u.size;m&&o===`petal`&&(_?(S.point=(n.tips[e.petal-1]??n.tip).clone().applyMatrix4(d),S.height=.71*u.size):(i===`chrysanthemum`||i===`sunflower`)&&(S.height=1.46*u.size),C=S.height*.93),v&&(f||a===`flower`)&&(S.height=2.4*u.size,C=2.08*u.size);let w=.5,T=.47;return f&&(w=l?.5:.611,T=l?.399:.446,l?S.height=Math.max(S.height,(v?3.18:3.68)*u.size):r<1.22&&(S.height*=1.11)),s&&(l?(T=.25,S.height=Math.max(7.8*u.size,S.height)):w=.317),m&&(T=l?.43:.45),c&&(w=.5,T=.47),{...S,point:S.point.clone(),height:Math.max(S.height,C/r),x:w,y:T,focus:ee}}function de(e,t,n){let r=Math.atan2(Math.sin(t.yaw-e.yaw),Math.cos(t.yaw-e.yaw));return{point:e.point.clone().lerp(t.point,n),height:A(e.height,t.height,n),pitch:A(e.pitch,t.pitch,n),yaw:e.yaw+r*n,x:A(e.x,t.x,n),y:A(e.y,t.y,n),focus:A(e.focus,t.focus,n)}}var et=class{camera=new s(36,1,.027,220);pose;move;touched=!1;drift=0;distance=0;aim(e,t,n=!1){this.touched=n,!this.pose||!t?(this.pose=e,this.move=void 0,this.drift=0):this.move={from:this.pose,to:e,start:performance.now()}}stop(){this.pose&&(this.pose.yaw+=this.drift),this.drift=0,this.move=void 0,this.touched=!0}orbit(e,t){this.stop(),this.pose.yaw-=e*.006,this.pose.pitch=j(this.pose.pitch+t*.006,-1.552,1.552)}pan(e,t,n){this.stop();let r=this.pose.height/n;this.pose.point.addScaledVector(E(1,0,0).applyQuaternion(this.camera.quaternion),-e*r).addScaledVector(E(0,1,0).applyQuaternion(this.camera.quaternion),t*r)}zoom(e){this.stop(),this.pose.height=j(this.pose.height*e,.48,110)}update(e,t,n,r,i){if(this.move){let{from:e,to:t,start:r}=this.move,i=(n-r)/890;this.pose=de(e,t,M(i)),i>=1&&(this.move=void 0)}let{x:a,y:o,point:s,yaw:c,pitch:l,height:u}=this.pose;this.distance=u*.5/le,this.drift=i&&!this.touched?.06*Math.sin(r*.156):0;let d=k(c+this.drift,Math.cos(l),Math.sin(l));this.camera.position.copy(s).addScaledVector(d,this.distance),this.camera.lookAt(s),this.camera.near=j(this.distance*.015,.012,1),this.camera.far=Math.max(220,this.distance*3.1),this.camera.setViewOffset(e,t,e*(.5-a),t*(.5-o),e,t),this.camera.updateMatrixWorld()}get animating(){return!!this.move}get idle(){return!this.touched}},{sin:tt,cos:nt,PI:rt}=Math,R=class{mesh=new I(!0);tips=[];first;dew=N(209);fine;far;constructor(e){this.fine=e===`close`,this.far=e===`far`}blade(e,t,n,r,i,a=!1){let o=this.tips.length+1,s=this.fine?a?20:36:this.far?4:a?6:13,c=this.fine?a?12:31:this.far?4:a?6:14;this.mesh.grid(s,c,F.Petal,i,o,(i,a)=>{let o=2*i-1;return{p:e(o,a,1),half:e(o,a,.5),bud:e(o,a,0),tint:t(o,a),offset:n,phase:r,occlusion:.52+.48*Math.sqrt(a)}}),this.tips.push(e(0,.68,1)),o===1&&(this.first=this.tips[0].clone().add(n));let l=a?+(o%7==1):o<=12?3:0;if(this.fine)for(let s=0;s<l;s++){let s=this.dew(-.62,.62),c=this.dew(.45,.93),l=e(s,c,1),u=e(s,c,.5),d=e(s,c,0),f=this.dew(.004,a?.011:.023);this.mesh.oval(l,E(f,f,f),t(s,c),F.Drop,9,D,i,o,e=>({half:e.clone().sub(l).add(u),bud:e.clone().sub(l).add(d),offset:n,phase:r}))}}cup(e,t,n,r=6787652){let i=E(0,-.48,0),a=P(r);this.mesh.oval(E(0,-.075,0),E(e,.126,e),a,F.Receptacle,this.fine?24:9,D,0,-2,()=>({offset:i}));for(let r=0;r<t;r++){let o=r*O/t;this.mesh.grid(this.fine?8:4,this.fine?13:5,F.Sepal,r,-2,(s,c)=>{let l=s*2-1,u=o+l*4.1/t*(1-.96*c**2),d=t=>k(u,e*(.47+.54*tt(c*rt*.64))+n*c*(.42+.58*t),-.17+.14*tt(rt*c)+c*((1-t)*.49-.04+.05*nt(r)));return{p:d(1),half:d(.9),bud:d(0),tint:a,offset:i}})}}stamens(e,t,n,r,i=0xf7b22b,a=1){let o=N(151),s=E(0,.38,0);for(let c=0;c<e;c++){let e=c*2.39996,l=k(e,t*o(.5,1),n*o(.8,1.14)),u=k(e,r,.035),d=k(e+.1,r*.82,n*.73),f=e=>({offset:s,bud:E(e.x*.37,e.y*.7,e.z*.37),half:E(e.x*.73,e.y*.93,e.z*.73)}),p=P(0xffeda5),m=P(i).lerp(p,o(0,.42));if(this.mesh.tube(L(u,d,l,this.fine?7:3),.006*a,p,F.Filament,this.fine?6:3,c,-1,f),this.mesh.oval(l,E(.014,.023,.013).multiplyScalar(a),m,F.Pollen,this.fine?9:4,l.clone().sub(d).normalize(),c,-1,f),this.fine)for(let e=0;e<3;e++){let t=l.clone().add(k(c+e*2,.013*a,o(-.01,.01)));this.mesh.oval(t,E(.004,.006,.004).multiplyScalar(a),m,F.Pollen,4,D,c,-1,f)}}}finish(e,t,...n){return{shape:this.mesh.finish(),center:e,petals:this.tips.length,tips:this.tips,tip:this.tips[0],labels:[{name:t,point:this.first},...n.map(([e,t])=>({name:e,point:t}))]}}},{sin:z,cos:it,PI:B}=Math,at=B*(3-Math.sqrt(5));function ot(e,t,n,r){let i=N(513),a=P(r?4990484:0xe5900b),o=E(0,.23,0);e.mesh.oval(E(0,.045,0),E(t,.128,t),a,F.Receptacle,e.fine?36:14,D,0,-3,()=>({offset:o}));let s=e.fine?n:e.far?29:Math.round(n*.36),c=t/Math.sqrt(s);for(let n=0;n<s;n++){let l=at*n,u=Math.sqrt((n+.45)/s),d=.06+.114*Math.sqrt(1-u**2),f=M((u-.58)*3),p=k(l,u*t,d+i(.021,.042)+.02*f),m=a.clone().lerp(P(r?0xb25512:0xffd53c),i(.05,.45)+f*.46);r&&u<.31&&m.multiplyScalar(.61);let h=.16+.58*(1-u);if(e.mesh.grid(e.fine?10:5,e.fine?4:2,F.Pollen,n,-1,(e,t)=>{let n=e*O+l,r=c*(.89+.14*it(5*n))*(1-.43*t+.27*t**4),i=p.clone().add(k(n,r,(t-1)*.078+.009*it(5*n)*t));return{p:i,tint:m.clone().multiplyScalar(.58+.59*t),offset:o,phase:h,bud:E(i.x,i.y-.049*t,i.z),half:E(i.x,i.y-.027*t,i.z)}}),e.fine&&u>.73&&n%3){let t=P(0xffba21).lerp(P(0xffed80),i()),r=k(l,.41,1).normalize();for(let i of[-1,1]){let a=p.clone().add(k(l,i*c*.25,.005));e.mesh.oval(a,E(.004,.014,.004),t,F.Pollen,4,r,n,-1,e=>({offset:o,phase:h,bud:e.clone().add(E(0,-.06,0)),half:e.clone().add(E(0,-.033,0))}))}}}}var{sin:V,cos:st,PI:H,abs:ct}=Math;function lt(e,t,n){let r=e.mesh,i=E(0,.36,0),a=P(t?0xffefa9:0xc5da7a),o=P(t?9844757:4337719),s=P(9745991),c=t?.22:.49;r.oval(E(0,c*.5,0),E(.083,c*.54,.083),s,F.Receptacle,e.fine?20:7,D,1,-3,()=>({offset:i}));let l=E(t?-.063:0,n,.019);r.tube(L(E(0,c*.82,0),E(.02,n*.76,0),l,10),t?.014:.034,a,F.Filament,10,1,-3,()=>({offset:i}));for(let e=0;e<3;e++){let n=k(O*e/3,.031,0).add(l);r.oval(n,E(.039,.026,.04),t?P(8680247):a,F.Pollen,10,D,e,-3,()=>({offset:i}))}let u=N(217);for(let s=0;s<6;s++){let c=O*s/6+.33,l=k(c,t?u(.225,.37):.17,n*u(.69,.91)),d=k(c,t?.09:.155,n*.6),f=t?k(c+H/2,1,u(-.5,.5)).normalize():k(c,.14,1).normalize(),p=e=>({offset:i,bud:E(e.x*.42,e.y*.8,e.z*.42),half:E(e.x*.77,e.y,e.z*.77)});r.tube(L(k(c,.074,.023),d,l,e.fine?11:5),e=>.018-.01*e,a,F.Filament,8,s,-1,p);for(let n of[-1,1]){let i=l.clone().addScaledVector(k(c),n*.014);if(r.oval(i,E(.022,t?.113:.091,.023),o,F.Pollen,e.fine?14:6,f,s,-1,p),e.fine)for(let e=0;e<42;e++){let e=i.clone().addScaledVector(f,u(-.09,.09)).add(k(u(0,O),.021,u(-.014,.014)));r.oval(e,E(.005,.006,.005),P(t?0xe47a22:0xfad763),F.Pollen,4,D,s,-1,p)}}}}var{sin:U,cos:W,PI:G,abs:ut,sqrt:dt}=Math,en={sunflower:function(e,t){let n=new R(t),r=N(26+e),i=e?.36:.46;ot(n,i,e?547:843,!0),n.cup(i*.93,22,.27);for(let t=0;t<2;t++){let a=(e?13:19)+t;for(let o=0;o<a;o++){let s=O*(o+.41*t)/a+r(-.038,.038),c=r(.94,1.09)-i-t*.045,l=r(-.33,.16)+.28*t,u=r(.86,1.11)*(e?.152:.109),d=r(0,O);n.blade((e,n,r)=>{let a=n*(1-.23*e*e-.018*it(9*e)+.035*e*z(s)),o=A(2.265,l,r),f=z(14*e+a*1.4)*.007+.016*it(11*a+d),p=.052+.076*t+a*c*z(o)+.051*z(a*B)+(e*e*.061+f+.069*e*z(d))*a-.095*r*a**4,m=i*.86+c*a*it(o)+.07*(1-r)*z(a*B);return k(s,m,p).add(k(s+B/2,e*u*(.23+.8*Math.max(0,z(a*B))**.68)+.03*z(d)*a))},(t,n)=>P(e?7935250:0xe87703).lerp(P(e?0xb6350c:0xffb904),M(n*3)).lerp(P(0xffe439),M((n-(e?.46:.28)+t*t*.1)*(e?6:1.35))),k(s,.84,t*.31),t*.13+r(0,.08),d,!0)}}return n.finish(.11,`舌状花`,[`管状花`,E(.24,.43,0)],[`花盘`,E(0,.44,0)],[`总苞`,E(0,-.57,.39)])},tulip:function(e,t){let n=new R(t),r=N(775),i=!!e;for(let e=0;e<6;e++){let t=O*e/6+r(-.065,.065),a=e%2,o=r(0,O),s=r(1.44,1.55);n.blade((e,n,r)=>{let c=n*(1-(i?.32*e*e:.135*e**4)+.014*e*V(o)),l=.026*V(12*e+o)+.007*V(27*e),u=(i?.64:.2)*c**5,d=.082*(1-c)+(.396+r*.165-.047*a)*V(H*c*.78)+(.12+u)*r*c+l*c+r*.048*V(o)*c+.22*(r-1)*c**3+.038*e*c,f=s*c*(1-r*(i?.184:.11))+.04*c*V(o+4*e),p=.79-.08*a-(i?.21:.05)*c;return k(t+e*p+.102*c,d,f)},(e,t)=>P(i?0xffc92f:3280942).lerp(P(i?0xf4460c:7410754),M(t*1.8)).lerp(P(i?0xffd247:0xc65181),(.15+.66*ct(e)**3)*t),k(t,1.08,a*.37),.13*a+r(0,.05),o)}return lt(n,!1,.71),n.mesh.oval(E(0,-.02,0),E(.119,.101,.119),P(9090133),F.Receptacle,14,D,0,-2,()=>({offset:E(0,-.4,0)})),n.finish(.68,`花被片`,[`花药`,E(.17,.96,0)],[`柱头`,E(0,1.07,.02)],[`花托`,E(0,-.42,0)])},lily:function(e,t){let n=new R(t),r=N(13),i=!!e;for(let e=0;e<6;e++){let t=O*e/6+.045,a=e%2,o=r(0,O),s=(a?.29:.228)*r(.94,1.1);n.blade((e,n,r)=>{let c=n*(1-.177*e*e+.018*e*V(o)),l=c*(i?2.52:3.53)+.061*V(o),u=i?.076+.33*c+.49*c**3:.072+.433*(1-st(l))+.079*c,d=i?1.45*c-.48*c**5:.55*V(l)+.042*c,f=s*(.093+Math.max(0,V(H*c*(i?.83:.99)))**.61),p=e*e*f*(.44+.085*V(21*c+o))-.026*Math.exp(-e*e*65),m=k(t,u-p*st(l),d+p*V(l)+a*.045).add(k(t+H/2,e*f+.033*c*V(o))),h=n*(.999-.07*e*e);return k(t+.81*e,.015+.191*V(h*H*.993)+.017*(1-a),1.4*h).lerp(m,M(r*1.08))},(e,t)=>P(i?0xcada83:0xc0380e).lerp(P(i?0xfffef4:0xff7819),M(t*2.1+ct(e)*.37)).lerp(P(i?0xfff7ee:0xffb544),t*t*.57),k(t,1.07,a*.4),.1*a+r(0,.046),o)}let a=i?1.25:1.02;return lt(n,!0,a),n.finish(i?.69:.35,`花被片`,[`花药`,E(.28,a*.86+.36,0)],[`柱头`,E(-.063,a+.36,.019)],[`子房`,E(0,.48,0)])},hydrangea:function(e,t){let n=!!e,r=N(784),i=new R(t),a=i.mesh,o=P(7573846),s=P(5721768),c=P(0xd8f1ef),l=(e,t)=>{let n=A(.36,1,t);return E(e.x*n,e.y*A(.58,1,t),e.z*n)},u=e=>({bud:l(e,0),half:l(e,.5)}),d=n?14:58;for(let e=0;e<d;e++){let t=n?O*e/d:e*2.39996,f=n?.82:dt(e/d)*.88,p=n?.36:Math.asin(f*1.085),m=k(t,f,(n?.21:.69*W(p))+r(-.048,.048)),h=k(t,U(p),W(p)),g=k(t,W(p),-U(p)),_=k(t+G/2),v=k(t,.11,.095),y=k(t,f*.87,.19*h.y),b=.38*(1-f)+r(0,.12);a.tube([E(),v,m],e=>.015-.009*e,o,F.Stem,4,e,-2,(e,t)=>({...u(e),phase:b,offset:y.clone().multiplyScalar(t)}));let x=(n?.246:.193)*r(.88,1.16),ee=n?P(0xfffefd):P(6528511).lerp(P(0xaf8ee3),r(0,.88)),S=r(0,O);for(let n=0;n<4;n++){let r=S+n*G/2,a=g.clone().multiplyScalar(W(r)).addScaledVector(_,U(r)),o=_.clone().multiplyScalar(W(r)).addScaledVector(g,-U(r)),u=y.clone().addScaledVector(a,.12);i.blade((r,i,s)=>{let c=i*(1-r*r*.3+r*.058),u=.13+.12*W(e+n)+1.42*(1-s),d=x*.615*U(c*G*.965)**.72;return l(m,s).addScaledVector(a,c*x*W(u)).addScaledVector(o,r*d*(.24+.76*s)).addScaledVector(h,x*c*(U(u)+r*r*.15+.04*U(8*r+t)))},(e,t)=>s.clone().lerp(ee,M(t*1.6+.17)).lerp(c,M(t*.64+ut(e)*.29)*.45),u,b,e+n*.12,!0)}a.oval(m.clone().addScaledVector(h,.028),E(.028,.034,.028),c,F.Receptacle,i.fine?10:5,h,e,-3,e=>({...u(e),phase:b,offset:y}));for(let t=0;t<5;t++){let n=m.clone().addScaledVector(g,.022*U(t*O/5)).addScaledVector(_,.022*W(t*O/5)).addScaledVector(h,.049);a.oval(n,E(.009,.012,.009),s,F.Pollen,5,h,e,-1,e=>({...u(e),phase:b,offset:y}))}}if(n)for(let e=0;e<138;e++){let t=e*2.39996,n=dt(e/138),l=k(t,.655*n,.39-.138*n*n+r(-.043,.04)),d=k(t,.54*n,.23);if(a.tube([E(),l],.005,o,F.Stem,4,e,-2,(e,t)=>({...u(e),offset:d.clone().multiplyScalar(t)})),a.oval(l,E(.051,.061,.051),s.clone().lerp(P(9422591),r()),F.Receptacle,i.fine?8:4,D,e,-3,e=>({...u(e),offset:d})),i.fine)for(let t=0;t<6;t++){let n=k(t*O/6,.04,.069).add(l);a.tube([l,n],.003,c,F.Filament,3,e,-1,e=>({...u(e),offset:d})),a.oval(n,E(.008,.008,.008),c,F.Pollen,4,D,e,-1,e=>({...u(e),offset:d}))}}return i.finish(n?.28:.45,`萼片`,[`小花`,E(0,n?.65:.93,0)],[`分枝`,E(-.32,.28,.12)],[`花梗`,E(0,0,0)])},chrysanthemum:function(e,t){let n=new R(t),r=N(883),i=!!e,a=i?[22,22,19,18,14,11]:[21,20,18,16,15,14,12,10,8];return n.cup(.24,15,.18),ot(n,.135,77,!1),a.forEach((e,t)=>{let o=t/(a.length-1);for(let a=0;a<e;a++){let s=(a+t*.47)*O/e+r(-.035,.035),c=r(0,O),l=r(.72,1.22),u=(i?.95-.56*o:.88-.29*o)*r(.93,1.08),d=r(.92,1.1)*(i?.036:.124-.054*o),f=P(i?0xfca6de:0xffef8b).lerp(P(0xfff8eb),r(.02,.35));n.blade((e,t,n)=>{let r=t*(1-(i?.028:.107)*e*e);if(n===0){let n=t*(.966-.051*e*e),r=(.263-.159*o)*z(B*n)+(.181-.12*o)*(1-n);return k(s+e*.21,r+.016,n*(.63-.094*o)+.04*o)}let a=A(1.8,(i?-.48:-.62)+(i?1.82:2.02)*o+.07*z(c),n),f=r**5*l*(i?.18:.13),p=s+r*(.12*z(c)+.14*o)+f*z(c),m=.07+.13*(1-o)+r*it(a)*u-f*(i?.58:1)+(.08+.08*(1-n))*z(r*B),h=.032+.19*o+r*u*z(a)+f+.024*z(7*r+c)*r,g=e*(i?2.94-1.85*r**5:1.09+.61*o),_=d*(.33+.67*z(t*B*.77));return k(p,m,h+_*(1-it(g))).add(k(p+B/2,_*z(g)))},(e,t)=>P(i?9446759:0xd86908).lerp(f,M(t*.91+e*e*.09)),k(s,1.14-.62*o,o*.73-.29),o*.43+r(0,.035),c,!0)}}),n.finish(.24,`舌状花`,[`管状花`,E(.1,.42,0)],[`花托`,E(0,.27,.1)],[`总苞`,E(0,-.57,.22)])},peony:function(e,t){let n=new R(t),r=N(143),i=!!e;n.cup(.19,5,.36),n.stamens(n.fine?112:32,.31,.34,.113,0xffb01b,.93);for(let e=0;e<5;e++){let t=e*O/5,r=E(0,.37,0);n.mesh.oval(k(t,.069,.166),E(.047,.134,.045),P(0x9cbc54),F.Receptacle,12,k(t,.31,1).normalize(),e,-3,()=>({offset:r})),n.mesh.oval(k(t,.117,.3),E(.044,.028,.036),P(0xa8094c),F.Pollen,10,D,e,-3,()=>({offset:r}))}let a=i?[8,8,7]:[9,10,9,9,8,7,6];return a.forEach((e,t)=>{for(let o=0;o<e;o++){let s=(t+o/e)/a.length,c=O*o/e+t*2.39+r(-.074,.074),l=r(0,O),u=r(.91,1.08),d=P(i?0xffefa0:0xff8ea9),f=P(i?0xffd442:0xe4165d).lerp(d,r(0,.31));n.blade((e,t,n)=>{let r=.033*U(7*e+l)+.018*U(14*e+c)+.006*W(28*e),a=t*(.945-.24*e**4+r+.047*e),o=U(G*a),d=.19+(i?.51:1.16)*s+.16*U(l),f=.075+u*(a*W(d)+.114*o-.102*s*a*a)+.087*a*e,p=a*(.16+.57*U(d))+.26*o-.21*(1-s)*a**4+(.14*e*e+.026*U(e*6+l)+r+.113*e*U(c))*a,m=(.431-.219*s)*U(G*Math.min(.97,a**1.32*.77))**.65,h=k(c+.21*a,f-.08*e*e*a,p).add(k(c+.21*a+G/2,m*e+a*.043*U(l)));return k(c+e*.65,(.32-.09*s)*U(G*Math.min(.99,a)*.97)+.038,a*.71).lerp(h,M(n*(1.21-.21*s)))},(e,t)=>P(7080745).lerp(f,M((t-.1+ut(e)*.11)*4.1)).lerp(d,M((t-.52)*1.91)*.61),k(c,1.14-.65*s,s*.88-.39),s*.42,l)}}),n.finish(.39,`花瓣`,[`雄蕊`,E(.24,.7,0)],[`心皮`,E(0,.66,.08)],[`萼片`,E(-.28,-.57,.19)])},orchid:function(e,t){let n=new R(t),r=n.mesh,i=!!e,a=P(i?0xff97db:0xfffdf1),o=i?[1.94,-1.94,H,.79,-.79]:[1.8,-1.8,H,.63,-.63];for(let[e,t]of o.entries()){let r=e<2,o=(r?.49:.284)*(i?.86:1);n.blade((e,n,a)=>{let s=n*(1-(r?.25:.2)*e*e),c=o*(.04+V(H*s**1.38*.91)**.72),l=(r?i?.284:.205:.054)*V(s*H*.94)+s*(.12*e*e+.055*e+.024*V(e*9))+.035*s,u=k(t,s*(r?1.11:.93),l).add(k(t+H/2,e*c+(r?.08*s*Math.sign(t):0))),d=n*(.996-.077*e*e);return k(t+.92*e,.019+.269*V(H*d),.67*d).lerp(u,M(a*1.15))},(e,t)=>P(i?9708380:0xecce86).lerp(a,M(t*2.7)).lerp(P(0xfff0f7),.46*e*e),k(t,.96,r?.29:-.33),r?.1:.02,e)}n.blade((e,t,n)=>E(e*(.035+.138*V(H*t)+(i?.041:.068)*V(3*H*t)+.08*t),.08+.39*t+.14*e*e*V(H*t)-.12*t**4,.42*t*n+.065*st(e*H)*t),(e,t)=>P(0xffc61c).lerp(P(0x9c0945),M(t*1.83+.21*ct(e))).lerp(a,M((ct(e)-.75)*4)),E(0,.51,.77),.18,5);let s=E(0,.51,.77);for(let e of[-1,1])r.tube(L(E(e*.074,.36,.385),E(e*.21,.51,.42),E(e*.11,.48,.29),12),e=>.014-.012*e,a,F.Petal,6,5,6,e=>({offset:s,phase:.18,bud:E(e.x,e.y,0),half:E(e.x,e.y,e.z*.5)})),r.oval(E(e*.043,.27,.068),E(.039,.056,.043),P(0xffce25),F.Pollen,10,D,4,-1,()=>({offset:E(0,.46,0)}));return r.tube(L(E(),E(0,.24,-.21),E(0,.29,-.029),12),e=>.044+.05*e,a,F.Receptacle,12,0,-3,()=>({offset:E(0,.46,0)})),n.finish(.113,`花瓣`,[`合蕊柱`,E(0,.75,-.03)],[`唇瓣`,E(0,.84,1.07)],[`萼片`,E(0,-.25,-1.58)])},plum:function(e,t){let n=new R(t),r=N(754),i=!!e;n.cup(.128,5,.197,i?8825167:9312303),n.stamens(n.fine?42:n.far?6:18,.32,.4,.074,0xffbc18,1.09);let a=E(0,.38,0);return n.mesh.tube([E(),E(.02,.48,.01)],.013,P(0xb6d476),F.Filament,7,0,-3,()=>({offset:a})),n.mesh.oval(E(.02,.48,.01),E(.026,.02,.026),P(0xe0df6e),F.Pollen,8,D,1,-3,()=>({offset:a})),(i?[5,5,4]:[5]).forEach((e,t)=>{for(let a=0;a<e;a++){let o=O*(a+t*.5)/e+r(-.042,.042),s=r(-.095,.106),c=r(.955,1.055)-.114*t;n.blade((e,n,r)=>{let i=n*(1-.295*e*e-.066*e**6+.024*e),a=.03+i*c*(1-t*.113),l=(.29+t*.18+s)*i+.13*e*e*i+.09*U(G*i),u=(.52-.078*t)*U(G*i**1.36*.855)**.69,d=k(o,a,l).add(k(o+G/2,u*e)),f=n*(.995-.078*e*e);return k(o+.94*e,.018+(.36-t*.06)*U(f*G),.725*f).lerp(d,M(r*1.13))},(e,t)=>P(i?0xcad562:9833783).lerp(P(i?0xfffef1:0xf83665),M(t*1.83)).lerp(P(0xfff5ec),.54*t*t+.12*e*e),k(o,1.06-t*.13,t*.34),r(.02,.09)+t*.135,o)}}),n.finish(.23,`花瓣`,[`雄蕊`,E(.24,.77,.03)],[`雌蕊`,E(.02,.86,.01)],[`花萼`,E(0,-.6,.21)])},camellia:function(e,t){let n=new R(t),r=N(417),i=!!e;n.cup(.16,8,.21),i||(n.stamens(n.fine?108:26,.26,.49,.127,0xffac06,1.12),n.mesh.tube([E(),E(0,.28,0)],e=>.124-.032*e,P(0xffdf85),F.Filament,22,0,-3,()=>({offset:E(0,.37,0)})));let a=i?[8,8,8,8,8,7,6,5,4]:[6,6,5];return a.forEach((e,t)=>{for(let o=0;o<e;o++){let s=O*(o+.5*t)/e+r(-.022,.022),c=t/a.length,l=r(-.046,.046);n.blade((e,t,n)=>{let r=t*(1-.26*e**4-.027*W(5*e)+l*e),i=(1-c)**.84,a=s+e*(.66+.18*c)*(.77+.23*t)+(.13+.21*c)*r,o=.043+i*(.93*r+.119*U(r*G))-.082*c*r**5+.076*r*e,u=.163+.31*c+.155*U(r*G)+l+.14*e*e+.24*c*r+.057*e;return k(a,A((.305-.19*c)*U(r*G*.94)+.043,o,n),A(.73*r,u*r+.17*c,n))},(e,t)=>P(i?0xffe9b2:0x9d0426).lerp(P(i?0xfff9f6:0xff2148),M(t*1.65)).lerp(P(i?0xf34a8b:0xff6d7e),M((Math.max(t,ut(e))-.88)*8)*.78),k(s,1-c*.62,c*.83-.37),c*.38+r(0,.04),s)}}),n.finish(.31,`外瓣`,[i?`内瓣`:`雄蕊`,E(.14,i?1.17:.83,.05)],[i?`瓣心`:`花丝`,E(0,i?1.27:.55,0)],[`萼片`,E(0,-.63,.21)])}},{sin:K,cos:tn,abs:nn,PI:q}=Math,rn=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=e+n,l=a*a,u=Math.min(1,o*(1-.265*l**3-.079*l+.028*a*K(c))),d=M((u-.66)/.34),f=M(s*(1.27-.24*t)),p=K(u*q),m=.5*K(5*a+n)+.26*K(10*a+c)+.14*tn(16*a+3*n)+.05*K(28*a+e)+.025*K(51*a+c),h=m*(.13+.87*d)*(1-t*.6),g=(1-t)**1.08,_=(.006+.984*g)*i,v=((.022+.08*g)*(1-u)+_*(.73*(1-(1-u)**2.34)+.24*d+.03*u+p*(.3*t**1.4-.035*g)))*(1+((.128+.24*t)*a+.042*K(a*3+n)-.059*l)*u+.078*h)+.069*u*p,y=(.54+t*.39-.087*t**4)*(1-(1-u)**(1.03+.32*g))-(.114*g**1.7+.089*g)*d**1.6+(-.054*a+.028*l+.081*h+.033*K(c))*u;return k(e+a*((.89+.51*t)*r*(.72+.28*K(o*2.1)))+(.38+.58*t)*u+.054*m*u,A((.28-.155*t)*(.24*(1-u)+K(q*u*.96)**.73),v,f),A(u*(.86-.1*t),y,f))},an=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=o*(1-(.043+t*.07)*a*a),l=M(s*(1.28-.25*t)),u=(1.602-t*.79+.048*tn(n))*l,d=K(q*c)**.84,f=(.12-t*.06)*(1-c)+i*c*K(u)+d*(.32-.29*l)*(1-.32*t),p=c*i*tn(u)+.16*l*K(q*c*.88),m=r*(.36-.104*t)*(.017+K(q*c**.86)**.67),h=(.095*a*a+.028*a+.007*K(8*a+n))*d;return k(e,f-h*tn(u),p+h*K(u)).add(k(e+q*.5,m*a+.025*c*K(n)))},on=({angle:e,phase:t,width:n,length:r},i,a,o)=>{let s=a*(1-.25*i**4-.084*i*i+.026*i*K(t)),c=M(o*1.18),l=.025*K(8*i+t)+.014*K(17*i+e),u=.18*K(q*s)+.22*s+.085*i*s+.16*i*i*s,d=A(.31*K(q*s),.07+r*(.89*s+.04*l),c),f=A(.91*s,u-.17*s**6+l*s**2,c),p=A(.23,.584,c)*n*K(q*s**1.19*.83)**.8;return k(e+.2*s,d,f).add(k(e+1.68,i*p))},sn=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=o*(1-.31*a**4-.072*a**2-.115*Math.exp(-a*a*56)+.04*a*K(n)),l=M(s*(1.16-.16*t)),u=(1.48+.13*K(n)-.72*t)*l,d=K(q*c),f=.13*a*a+.05*a*K(e)+.044*K(a*5+n)*c**3,p=c*i*K(u)+.31*(1-l)*d-.75*f*c*tn(u),m=c*i*tn(u)+(f+.05)*c*K(u)+.04*d,h=r*(.535-.24*t)*(.035+K(q*c**1.34*.9)**.68),g=k(e,p,m).add(k(e+q*.5,a*h+c*.034*K(n)));if(l===1)return g;let _=o*(.992-.15*a**4-.035*a*a+.009*a*K(n)),v=(.29-.13*t)*(.15*(1-_)+K(q*_)**.72)*(1+.08*a);return k(e+.9*a*r+.37*_,v,(.83-.09*t)*_).lerp(g,1-(1-l)**2)};function cn(e,t){return e===`rose`&&!t?{shape:rn,rings:[5,6,6,5,5,4,3],center:.44,colors:[0xa3052d,0xff6782,0xffb8b4]}:e===`rose`?{shape:on,rings:[5],center:.22,colors:[0xfab530,0xffae57,0xfb4264]}:e===`lotus`&&!t?{shape:an,rings:[5,6,5,3],center:.33,colors:[0xffe487,0xffeedf,0xf45f99]}:e===`lotus`?{shape:an,rings:[6,6,5,5,4],center:.33,colors:[0xf4ed82,0xfffcef,0xfffbe8]}:t?{shape:sn,rings:[6,6,6,5,4],center:.27,colors:[0xb62254,0xf67da5,0xffc3d9]}:{shape:sn,rings:[5],center:.18,colors:[0xd53764,0xffd7df,0xfff5f1]}}function ln(e,t,n){let r=t===`lotus`,i=P(t===`cherry`?0xb04751:6982968),a=r?4:5;for(let o=0;o<a;o++){let s=o*O/a,c=(e,n,i)=>{let a=e*2-1,o=t===`cherry`?.078+.29*K(q*n*.65):(r?.5:.4)*(.22*(1-n)+K(q*n)**.81),c=r?1.14:t===`cherry`?.47:.98,l=r?.62:t===`rose`?.64:.34,u=.02*K(n*9+s),d=.05+l*n+u,f=t===`cherry`?.99:.63*i+.36;return k(s+a*(.791-.781*(n*f)**(1.3+.48*K(s))+.042*K(n*26)),A(o,d,i),A(-.05+n*c,-.058-n*.12+.14*K(q*n)+u+n*n*.19*K(s),i))};e.grid(n?8:3,n?19:5,F.Sepal,o,-2,(e,t)=>({p:c(e,t,1),bud:c(e,t,0),half:c(e,t,.85),tint:i.clone().lerp(P(7225125),M((t-.72)*3)),offset:k(s,.42,-.54),occlusion:.52+.44*t}))}e.oval(E(0,-.11,0),E(.128,.15,.128),i,F.Receptacle,n?16:7,D,0,-2,()=>({offset:E(0,-.54,0)}))}function un(e,t,n,r){let i=N(522),a=t===`lotus`,o=r===`close`,s=a?.35:n?.19:.27,c=a?s:s*.34,l=r===`far`?0:(o?1:.39)*(a?154:t===`rose`?85:33),u=E(0,.33,0),d=a?.19:n?.038:.042,f=()=>({offset:u}),p=P(0xffb21c),m=P(0xffefa6),h=P(a?0xffdf52:0xced45a);if(e.tube([E(),E(0,c*.74,0),E(0,c,0)],e=>d*(.49+.51*e),h,F.Receptacle,o?32:9,1,-3,f),e.oval(E(0,c,0),E(d,.036,d),h,F.Receptacle,o?32:8,D,1,-3,f),!a&&r!==`far`){let n=t===`cherry`?1:13;for(let t=0;t<n;t++){let r=.012*Math.sqrt(t),i=k(t*2.4,r*.66,c-.012),a=k(t*2.4+.14,r,s+.065+.02*tn(t*1.44)),o=n===1?.013:.006,l=i.clone().lerp(a,.6).add(E(.012,0,.006));e.tube(L(i,l,a,6),o,P(0xe1ea94),F.Filament,6,t,-3,f),e.oval(a,E(o*1.89,o*1.16,o*1.68),P(0xcacc69),F.Pollen,9,D,t,-3,f)}}if(a&&r!==`far`)for(let t=0;t<19;t++){let n=Math.sqrt(t/19),r=k(t*2.4,.157*n,s+.033-n**2*.015);e.oval(r,E(.024,.009,.024),P(0xc78f14),F.Receptacle,8,D,t,-3,f),e.oval(r.clone().addScaledVector(D,.005),E(.014,.009,.014),P(0x99a538),F.Pollen,7,D,t,-3,f)}for(let t=0;t<l;t++){let r=t*2.39996+i(-.04,.04),c=i(),l=k(r,d*.66,.03),u=d+(n?.048:.21)*(.21+.8*c),f=k(r+i(-.1,.1),u,s+i(.009,n?.081:.16)-.11*c),h=k(r,u*.75,f.y*.84),g=k(r,.21,.22),_=i(.004,.009)*(o?1:1.55),v=e=>({bud:E(e.x*.38,e.y,e.z*.38),half:E(e.x*.62,e.y,e.z*.62),offset:g});e.tube(L(l,h,f,o?5:2),_,m,F.Filament,o?5:3,c,-1,v);let y=p.clone().lerp(m,i(0,.61));if(e.oval(f,E(.013,a?.038:.025,.014),y,F.Pollen,o?7:4,f.clone().sub(h).normalize(),c,-1,v),o)for(let t=0;t<3;t++){let n=f.clone().add(k(i(0,O),.011,i(-.014,.014)));e.oval(n,E(.005,.004,.005),p,F.Pollen,4,D,t,-1,v)}}}function dn(e,t,n){if(e!==`rose`&&e!==`lotus`&&e!==`cherry`)return en[e](t,n);let{shape:r,rings:i,center:a,colors:o}=cn(e,t),[s,c,l]=o.map(P),u=i.reduce((e,t)=>e+t,0),d=n===`close`,f=n===`far`,p=e===`lotus`,m=new I(!0),h=N(88+t),g=N(527+t),_=e===`cherry`&&f,v=_?4:d?40:f?5:14,y=_?2:d?30:f?4:12,b=0,x=[];i.forEach((e,t)=>{for(let n=0;n<e;n++,b++){let a=u===5?0:(t+.78*n/e)/(i.length-.3),o=n/e*O+2.41*t-.95+h(-.09,.09),ee={angle:o,layer:a,phase:h(0,O),width:h(.96,1.055),length:h(.955,1.065)*(r===rn?1:1-.21*a)},S=b+1,C=h(),w=k(o,1.07-.43*a,.34-a*.53),T=a*.32+C*.045,te=c.clone().lerp(l,h(0,.17));if(_&&t!==0&&t!==i.length-1||f&&t>0&&t%2&&t<i.length-1)continue;let ne=(e,t,n)=>{let i=e*2-1;return r(ee,i,t,n)};if(m.grid(v,y,F.Petal,C,S,(e,t)=>{let n=e*2-1,i=s.clone().lerp(te,M(t*(p?3.25:1.7))).lerp(l,M((t+.18*nn(n)-(p?.62:.42))*1.42)*(1-a*.48));r===rn&&i.lerp(s,a*a*.28);let o=(.21+.79*M(t*1.15))*(1-a*(r===rn?.32:.05));return{p:ne(e,t,1),half:ne(e,t,.5),bud:ne(e,t,0),tint:i,offset:w,occlusion:o,phase:T}}),x.push(ne(.5,.71,1)),d&&b<16)for(let e=0;e<(b%3==0?10:4);e++){let e=g(.135,.865),t=g(.52,.962),n=ne(e,t,1),r=.003+(p?.036:.028)*g()**4.5,i=ne(e,t,0),a=ne(e,t,.5);m.oval(n,E(r,r,r),te.clone().lerp(l,t*.54),F.Drop,r>.012?14:7,D,C,S,e=>({bud:e.clone().sub(n).add(i),half:e.clone().sub(n).add(a),offset:w,phase:T}))}}}),_?(m.oval(E(0,-.052,0),E(.18,.19,.18),P(0xb6515a),F.Sepal,4),m.oval(E(0,.16,0),E(.117,.16,.117),P(0xfabd56),F.Pollen,4)):(ln(m,e,d),un(m,e,!p&&u>8,n));let ee=x[0];return{shape:m.finish(),petals:u,center:a,tip:ee,tips:x,labels:[{name:`花瓣`,point:ee.clone().add(k(-.95,1.07,.34))},{name:`雄蕊`,point:E(p?.46:.287,u>8&&!p?.432:.57,.08)},{name:p?`花托`:`雌蕊`,point:E(0,p?.71:u>8?.59:.675,0)},{name:`花萼`,point:E(-.04,-.68,.16)}]}}function er(e,t){let n=e===`lotus`,r=e===`cherry`,i=r?3.52:e===`plum`?2.32:1,a=N(1610),o=t.whole.point.clone().setY(t.ground);function s(e,t,n,r){return Array.from({length:e},(e,s)=>({base:o.clone().add(k(a(0,O),i*a(t,n),-i*.018)),axis:D,size:r*i*a(.49,1.61),spin:a(0,O),openness:1,id:-s-1}))}let c=new I;for(let e=0;e<14;e++){let e=a(0,O),t=a(.31,.97),n=a(.14,.45),r=k(e,a(.033,.21)),i=P(2442267).lerp(P(0xa6ae44),a());c.grid(1,3,F.Grass,e,0,(a,o)=>({p:r.clone().add(k(e,o*o*n,t*o)).add(k(e+Math.PI/2,(a-.5)*.053*(1.02-o))),tint:i,occlusion:.2+.8*o}))}let l=new I;for(let e=0;e<4;e++){let t=a(.21,.48),n=k(a(0,O),a(.09,.83),.05),r=P(3423279).lerp(P(7760212),a());l.oval(n,E(t,.56*t,t*.78),r,F.Stone,12,D,e)}let u=[{geo:c.finish(),items:s(n?108:e===`plum`?135:1250,n?7.6:.17,15,n?1.75:.41)},{geo:l.finish(),items:s(n?17:24,n?8.21:2.6,16,n?1.24:.62)}];if(r){let e=new I;e.grid(5,5,F.Fallen,0,0,(e,t)=>({p:E((e-.5)*Math.sin(t*Math.PI)**.51*.57,.18*t*t,t-.5),tint:P(0xffcadd)}));let n=s(160,.25,5.6,.084);n.forEach(e=>{e.base.y=a(-25,7)}),u.push({geo:e.finish(),items:n});let r=s(1050,.46,4.4,.077);r.forEach(e=>{e.base.y=t.ground+.028});let i=e.finish(),o=i.getAttribute(`form`);for(let e=0;e<o.count;e++)o.setX(e,F.Petal);u.push({geo:i,items:r})}return u}function tr(e,t,n=!1){let r=new I,i=N(1094),a=P(n?0xddbc86:8804921);function o(e,t,n,s,c){let l=e.clone().add(k(t,n,-i(.31,.89)*n)),u=L(e,e.clone().lerp(l,.55).add(k(t+1.2,i(-.33,.25)*n,-.12*n)),l,7);for(let e=1;e<u.length-1;e++)u[e].y+=i(-.04,.04)*n;if(r.tube(u,e=>s*(1-.89*e),a,F.Bark,6,t),c>0)for(let e=0;e<3;e++)o(u[3+2*e],t+i(-1.1,1.1),n*i(.46,.68),s*.44,c-1)}if(n)for(let n=-2;n<2;n++){let i=e.clone().add(E(n*t,0,0)),s=i.clone().add(E(t,0,0));r.tube(L(i,i.clone().lerp(s,.5).add(E(0,-.16,0)),s,16),e=>t*(.074+.116*Math.sin(Math.PI*e)**.54),a,F.Stem,15);for(let e=0;e<7;e++)o(i,e*2.41,t*.43,t*.015,1)}else for(let n=0;n<9;n++)o(e,n*2.41,t*i(.51,.97),t*.086,3);return r.finish()}function nr(e,t){let n=new I,r=N(178),i=P(0xf3d6a0);for(let a of e){let e=a.clone().add(E(0,-.23,0));if(t)for(let t=0;t<23;t++){let r=t*2.4,a=.24*Math.sqrt(t/23),o=k(r,.68,1).normalize();n.oval(e.clone().add(k(r,a,.15)),E(.103,.235,.083),i,F.Receptacle,11,o,t)}else n.oval(e,E(.245,.307,.245),P(0xb26a38),F.Receptacle,21),n.oval(e.clone().add(E(0,.193,0)),E(.126,.193,.126),i,F.Receptacle,15);for(let a=0;a<32;a++){let o=a*2.4,s=e.clone().add(k(o,r(.02,.12),t?.05:-.225)),c=L(s,s.clone().add(k(o,.42,-.34)),s.clone().add(k(o,r(.2,.85),r(-1.3,-.7))),10);for(let e of c.slice(1))e.x+=r(-.032,.032);n.tube(c,e=>.017-.014*e,i,F.Stem,5,a)}}return n.finish()}function rr(e){let t=new I,n=N(233);for(let r=0;r<15;r++){let i=r*2.4,a=e.clone().add(k(i,n(.54,1.9),n(-1.68,-.35))),o=L(e,e.clone().add(k(i,1.55,.37)),a,18);for(let[e,t]of o.entries())t.y+=.074*Math.sin(1.04*e)*e/18;t.tube(o,e=>.069-.035*e,P(0xb8c9b0),F.Stem,9,r),t.oval(o[18],E(.037,.094,.037),P(7777362),F.Stem,9,a.clone().sub(o[17]).normalize())}return t.finish()}function ir(e){let t=new I,n=N(368),r=P(0xc59960);for(let i of e){let e=L(i,i.clone().add(E(-.24,-1.2,.16)),i.clone().add(E(n(-.43,.39),-3.16,n(-.37,.28))),19);t.tube(e,e=>.136*(1-e)**1.36+.011,r,F.Bark,12);for(let i=0;i<34;i++){let a=2.4*i,o=e[1+Math.floor(i*.48)],s=n(.7,1.48)*(1-i/45),c=L(o,o.clone().add(k(a,.54*s,-.12)),o.clone().add(k(a+.18,s,-n(.44,.95))),8);t.tube(c,e=>.024-.02*e,r,F.Bark,5);for(let e of[3,5,7]){let n=c[e],i=n.clone().add(k(a+Math.sin(e)*.84,.27,-.36));t.tube([n,i],e=>.007-.005*e,r,F.Bark,4)}}}return t.finish()}function ar(e,t){let n=new I,r=N(864),i=P(t?0xb27539:0xd1ad75),a=t?14:64;for(let o=0;o<a;o++){let a=2.4*o,s=e.clone().add(k(a,r(.74,2.01),t?r(-3.64,-1.57):r(-1.25,-.41))),c=L(e,e.clone().add(k(a+.45,1.29,-.44)),s,13);for(let e=1;e<c.length;e++)c[e].x+=r(-.053,.053);let l=t?r(.095,.187):r(.013,.029);n.tube(c,e=>l*(.77+.42*Math.sin(4*e)-.39*e*e)+.008,i,F.Bark,t?9:5);for(let e=4;e<14;e+=2){let t=c[e],o=t.clone().add(k(a+r(-1,1),r(.26,.87),-r(.21,.65)));n.tube(L(t,t.clone().lerp(o,.66).add(E(0,.126,0)),o,5),e=>.018-.015*e,i,F.Bark,4)}}return n.finish()}var{sin:J,cos:or,PI:Y,abs:sr}=Math,X=(e,t,n=.13,r=0)=>({point:e,height:t,pitch:n,yaw:r}),cr=P(6591033),Z=P(6832179),lr=class{g=new I;leaves=[];flowers=[];rng=N(228);head(e,t,n=1,r=1,i=0){this.flowers.push({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:this.flowers.length})}blade(e,t,n,r,i,a=!1){let o=t.clone().normalize(),s=r===`strap`||r===`lance`||r===`fleshy`,c=t.length(),l=E(.17*J(i),.86,.52+.22*or(i)).cross(o).normalize(),u=o.clone().cross(l),d=-1-this.leaves.length,f=r===`glossy`||r===`fleshy`,p=P(f?1921324:s?4685381:4288043).lerp(P(f?5603649:0x99bc50),.19+.16*or(12*i));function m(a,o){let d=J(Y*o**.82)**.83;r===`heart`&&(d=J(Y*o**.59)**.75),r===`lobed`&&(d*=.72+.31*or(7*Y*o+.2)+.084*J(27*Y*o)),r===`divided`&&(d*=.64+.39*J(5*Y*o)),s&&(d=(.27+.73*J(o*Y*.84))*(1-o**(r===`fleshy`?8:3))**.49),!s&&sr(a)>.95&&(d*=.92+.08*J(o*Y*36));let f=sr(a)**1.6*(s?.39:.13),p=a*(.06*J(o*17+i)+.44*(o-.52)),m=c*((s?.16:.088)*J(o*Y)-(r===`strap`?.06:.13)*o*o),h=r===`heart`?o-.21*d*a*a:o;return e.clone().addScaledVector(t,h).addScaledVector(l,n*a*(d+.004)).addScaledVector(u,m+n*d*(f+p))}if(this.g.grid(a?14:6,a?62:15,F.Leaf,s?-11:f?-12:i,d,(e,t)=>({p:m(e*2-1,t),tint:p,occlusion:.65+.35*t})),a){let e=Array.from({length:18},(e,t)=>m(0,t/17));if(this.g.tube(e,e=>.008*c*(1.05-e),P(9874775),F.Stem,6,i,d),!s)for(let e of[-1,1])for(let t=1;t<7;t++){let n=Array.from({length:9},(n,r)=>m(e*r*.1,t*.115+.157*(r/8)**.8));this.g.tube(n,e=>.005*(1.1-e)*c,P(9349463),F.Stem,4,i,d)}}this.leaves.push(X(m(0,.49),c*1.49,o.y>.56?.37:.95,o.x*.55))}finish(e,t,n,r){return{stems:this.g.finish(),leaves:this.leaves,flowers:this.flowers,ground:e.y,roots:n,whole:t,rootView:r}}};function ur(e,t){let n=new lr,r=e===`sunflower`,i=e===`tulip`,a=r?9.1:i?5.4:6.28,o=E(.24,-a,-.56),s=r?E(-.19,.49,1):i?E(-.21,1,.29):t?E(.08,.33,1):E(-.18,.09,1),c=[E(),E(-2.14,-.83,-1.86),E(1.91,-.51,-2.26),E(3.44,-1.16,-3.81),E(-.47,-1.53,-3.47)],l=[];for(let[e,u]of c.entries()){let c=e?E(u.x+.21,-a,u.z-.37):o;l.push(c);let d=e?E(.63*J(e*3),1,.3+.38*or(e)):s,f=e?.72+.11*J(e):1;n.head(u,d,f,[1,.9,.43,1,.2][e],e*.78);let p=L(c,c.clone().lerp(u,.56).add(E(.23*J(1.6*e),0,-.16)),u,21);p[20]=u.clone().addScaledVector(d,-.15);let m=r?.089:.049;n.g.tube(p,e=>m*f*(1.14-.44*e),cr,F.Stem,12,e);let h=r?11:i?4:19;for(let t=0;t<h;t++){let a=t*2.4+e*1.7+1.1,o=p[Math.floor(2+(1-t/h)*(i?9:15))];if(r){let r=o.clone().add(k(a,.68,.34));n.g.tube([o,r],.025,cr,F.Stem,6),n.blade(r,k(a,(1.26+.62*t/h)*f,.16*J(t)),.67*f,`heart`,a,!e)}else i?n.blade(o,k(a,1.48*f,1.47+t*.254),.45*f,`strap`,a,!e):n.blade(o,k(a,(.92+.49*J(t*.17))*f,.45),.136*f,`lance`,a,!e&&t<7)}if(!i&&(!r||t)){let t=p[16],r=t.clone().add(E(1.13,.93,-.68));n.g.tube(L(t,t.clone().add(E(.88,.23,-.44)),r,9),.035,cr,F.Stem,8),n.head(r,E(.71,.81,.26),.61*f,e?.63:.16,.6)}}let u=r?ir(l):nr(l,!i);return n.finish(o,X(E(.21,-a*.412,-1.69),r?14.2:11.6),u,X(o.clone().add(r?E(.25,-1.36,-1.06):E(0,-.71,0)),r?7.4:4.2,.17))}function dr(e){let t=new lr,n=e===`chrysanthemum`,r=e===`camellia`,i=E(.4,r?-8:-6.7,-1.67),a=n?cr:Z,o=r?26:n?18:10,s=[i];if(r){let e=i.clone().add(E(-.21,1.87,-.1));t.g.tube([i,e],e=>.32-.12*e,Z,F.Bark,14);for(let n=0;n<6;n++){let r=e.clone().add(k(n*O/6,1.42,.97+.49*J(n)));t.g.tube(L(e,e.clone().lerp(r,.55).add(E(0,.24,0)),r,6),e=>.143-.052*e,Z,F.Bark,9),s.push(r)}}for(let c=0;c<o;c++){let o=c*2.4,l=c?k(o,t.rng(1.85,4.12),t.rng(i.y*.65,-.44)).add(E(.42,0,-1.99)):E();l.z>-.45&&c&&(l.y=Math.min(l.y,-2.36));let u=c?k(o,.82,1):r?E(.12,.49,1):E(-.26,.88,.74),d=c?t.rng(.53,.84):1;t.head(l,u,d,c?t.rng(.18,1):1,o);let f=r?s[1+Math.round(o/O*6)%6]:i,p=L(f,f.clone().lerp(l,.38).add(k(o+.38,.64,-.5)),l,17);p[16]=l.clone().addScaledVector(u,-.19),t.g.tube(p,e=>(r?.079:.064)*(1.12-.76*e),a,r?F.Bark:F.Stem,9,c);for(let i=0;i<(r?11:6);i++){let a=p[15-(r?i:2*i)],s=o+1.14+i*(e===`hydrangea`?1.57:2.4),l=r?.87+.49*d:d*1.57,u=e===`hydrangea`?[0,Y]:[0];for(let o of u){let u=k(s+o,1,(r?.34:.18)+.21*or(i)),d=a.clone().addScaledVector(u,.29);t.g.tube([a,d],.017,cr,F.Stem,5);let f=n?`lobed`:r?`glossy`:e===`peony`?`divided`:`ovate`;if(t.blade(d,u.clone().multiplyScalar(l),l*(r?.26:.35),f,s,c<2),e===`peony`)for(let e of[-.91,.91])t.blade(d,k(s+e,l*.67,.24),l*.173,`divided`,s+e,c===0)}}}let c=n||e===`peony`?ar(i,!n):tr(i,r?2.46:2.08);return t.finish(i,X(E(.3,i.y*.43,-1.52),r?13.4:12.1),c,X(i.clone().add(E(0,-1,0)),7.2,.23))}var ei={sunflower:e=>ur(`sunflower`,e),tulip:e=>ur(`tulip`,e),lily:e=>ur(`lily`,e),hydrangea:()=>dr(`hydrangea`),chrysanthemum:()=>dr(`chrysanthemum`),peony:()=>dr(`peony`),orchid:function(){let e=new lr,t=E(-1.83,-5.2,-1.43);for(let n=0;n<8;n++){let r=(n%2?1.6:-1.4)+.46*J(n*3.1);e.blade(t.clone().add(E(0,.13*n,0)),k(r,2.34-.075*n,.43+.145*n),.57,`fleshy`,n,!0)}let n=t.clone().add(E(0,.91,0));e.g.tube([t,n],.087,cr,F.Stem,10);for(let t=0;t<2;t++){let r=t?E(-3.45,-.63,-2.9):E(-.24,-.24,-.77),i=L(n,n.clone().add(E(-.46,3.27,-.87)),r,19),a=r.clone().add(E(t?-1.54:3.45,-1.35,-.73)),o=L(r,r.clone().add(E(t?-1.43:2.9,.67,-.12)),a,20);e.g.tube([...i,...o.slice(1)],e=>.052-.036*e,P(7361336),F.Stem,10);let s=[i[15],r,o[5],o[10],o[15],o[18],o[20]];for(let n of[1,0,2,3,4,5,6]){let r=s[n],i=!t&&n===1,a=i?E(.02,.14,1):E(J(n*2.6)*.57,.25*or(n*Y),1),o=i?E():r.clone().add(E(n?.16:-.54,n%2?.39:-.55,.31));e.g.tube(L(r,r.clone().lerp(o,.69).add(E(0,.12,-.16)),o,6),.023,cr,F.Stem,6),e.head(o,a,i?1:.8-n*.058,n<4?1:n===4?.49:.09,.086*J(n))}}return e.finish(t,X(E(-.53,-2.29,-1.2),10.3),rr(t),X(t.clone().add(E(0,-.65,0)),5.5,.18))},plum:function(){let e=new lr,t=E(-1.87,-19.7,-8.9),n=L(t,E(2.2,-12.5,-8.1),E(-2.47,-5.46,-10.3),22);e.g.tube(n,e=>.88-.53*e,Z,F.Bark,18);let r=P(7939891);function i(t,n,i,a){let o=n.normalize(),s=t.clone().addScaledVector(o,.41*i);e.g.tube([t,s],.061*i,r,F.Stem,6),e.head(s,o,i,a,e.rng(0,O))}let a=E(.11,-.175,-.355),o=L(n[15],E(-3.76,-1.49,-5.7),a,17);e.g.tube(o,e=>.39-.307*e,Z,F.Bark,12),i(a,a.clone().multiplyScalar(-1),1,1);let s=L(a,E(1.69,.54,-.75),E(3.31,2,-1.22),14);e.g.tube(s,e=>.091-.056*e,Z,F.Bark,8),i(s[5],E(.38,.68,1),.69,.85),i(s[6],E(.19,-.77,1),.57,.16),i(o[15],E(-.68,.48,1),.71,.72),e.blade(o[14],E(-1.25,.37,.51),.33,`ovate`,2,!0);for(let t=0;t<13;t++){let r=t*2.4,a=n[9+t],o=a.clone().add(k(r,e.rng(6.3,10.8),e.rng(4.4,8.2)));o.z=Math.min(o.z,-3.35);let s=L(a,a.clone().lerp(o,.72).add(E(-.41,-2.19,.89)),o,16);for(let e=1;e<16;e++)s[e].add(k(r+e*1.24,.17,.21*or(e)));e.g.tube(s,e=>.36-.29*e,Z,F.Bark,10);for(let n=0;n<6;n++){let a=s[6+n*2],o=r+2.4*n,c=a.clone().add(k(o,e.rng(1.9,4.1),e.rng(2.2,4.7)));c.z=Math.min(-2.16,c.z);let l=L(a,a.clone().lerp(c,.34).add(k(o+.9,.48,-.52)),c,11);e.g.tube(l,e=>.105-.073*e,Z,F.Bark,7);for(let t=1;t<=10;t++){let n=k(o+2.4*t,1,e.rng(-.45,.79));i(l[t],n,e.rng(.29,.51),e.rng()<.21?.13:e.rng(.69,1))}n===3&&e.blade(c,k(o,.77,.39),.204,`ovate`,t)}}return e.finish(t,X(E(-.6,-6.54,-8.5),34,.018),tr(t,5.7),X(t.clone().add(E(0,-2,0)),18,.23))},camellia:()=>dr(`camellia`)},{sin:Q,cos:ti,PI:ni}=Math,ri=(e,t,n=.12,r=0)=>({point:e,height:t,pitch:n,yaw:r}),$=(e,t,n=1,r=1,i=0)=>({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:0});function ii(e,t,n,r,i,a,o,s=!1){let c=-1-t.length,l=r.length(),u=r.clone().normalize(),d=E(.14*Q(a),.89,.48+.4*ti(a)).cross(u).normalize(),f=u.clone().cross(d),p=P(s?9009202:2511406).lerp(P(s?0xbbee68:6723383),.41+.34*Q(a*55)),m=(e,t)=>{let s=o&&Math.abs(e)>.95?t*19%1*.11:0,c=i*(.005+Q(ni*t**.82)**.85)*(1-s),u=.042*Q(12*t+a)+.014*Q(t*46),p=c*(.16*Math.abs(e)-e*e*.21+e*u+e*(t-.5)*.53);return n.clone().addScaledVector(r,t).addScaledVector(d,c*e).addScaledVector(f,l*(.111*Q(t*ni)-.13*t*t)+p)};if(e.grid(o?10:4,o?58:9,F.Leaf,a,c,(e,t)=>({p:m(e*2-1,t),tint:p,occlusion:.68+.32*t})),o){let t=Array.from({length:15},(e,t)=>m(0,t/14));e.tube(t,e=>(.013-e*.012)*l,P(9349709),F.Stem,5,a,c);for(let t=0;t<5;t++){let n=.18+t*.145,r=(t%2?1:-1)*(.3+.13*ti(a*32+t)),i=l*(.003+.015*Q(t+a)**6);e.oval(m(r,n),E(i,i,i),p,F.Drop,12,D,a,c)}}t.push(ri(m(0,.52),l*1.41,s?.93:.84,u.x*.56))}function ai(){let e=new I,t=N(397),n=[],r=[$(E(),E(-.29,.69,.73)),$(E(1.29,-.39,-.71),E(.38,1,.01),.73,.17,2),$(E(-2.34,-.92,-3.2),E(-.37,.85,.53),.79,.75),$(E(2.2,-1.38,-2.25),E(.3,.67,.4),.86,.92,1.4),$(E(-.45,-1.66,-2.33),E(-.3,1,-.5),.94,.39,1.9)],i=E(.75,-7.82,-1.82);for(let e=0;e<16;e++){let n=e*2.4,a=i.clone().add(k(n,t(2.1,4.5),t(2.86,5.75)));a.z>-.4&&(a.y-=.7),r.push($(a,k(n,.82,1),t(.53,.88),t(.08,1),n))}let a=P(6586419);function o(r,i,o,s){let c=r.clone().addScaledVector(i,o*.65),l=i.clone().cross(D).normalize(),u=t(0,16);e.tube([r,c],e=>(.016-.008*e)*o,a,F.Stem,6),ii(e,n,c,i.clone().multiplyScalar(o*.87),o*.254,u,s);for(let t of[-1,1]){let a=r.clone().lerp(c,.48+t*.04);ii(e,n,a,i.clone().multiplyScalar(o*.47).addScaledVector(l,o*.52*t),o*.184,u+t*.84,s)}}return r.forEach(({base:n,axis:r},s)=>{let c=n.clone().add(E(t(-.37,.4),-t(1.3,2),-t(.3,1.07)));s===0&&c.set(.38,-2.3,-.29);let l=n.clone().addScaledVector(r,-.109),u=L(i,c,l,18);u[17]=l.clone().addScaledVector(r,-.14),e.tube(u,e=>.038+(.046+.008*Q(s))*(1-e),a,F.Stem,10,s),s===0&&(o(u[16],E(-.97,.152,-.198),1.27,!0),o(u[15],E(.94,.296,.012),1.18,!0),o(u[14],E(-.52,.04,.84),1.43,!0));for(let n=0;n<6;n++){let r=2.41*n+s,i=u[5+2*n-(s===0?3:0)];o(i,k(r,.92,t(.08,.6)),t(.58,1.04),s<2&&n>=4);let a=i.clone().add(k(r+2.8,.103,-.052));e.tube([i,i.clone().lerp(a,.6).add(E(0,.032,0)),a],e=>.043*(1.01-e),P(0x9c5835),F.Stem,6)}}),{stems:e.finish(),roots:tr(i,2.37),flowers:r,leaves:n,ground:i.y,whole:ri(E(.5,-3.56,-1.73),11.6),rootView:ri(i.clone().add(E(0,-1.05,0)),7.9)}}function oi(){let e=new I,t=N(44),n=[],r=[$(E(),E(-.14,.98,.13)),$(E(1.66,-.44,-1.6),E(.17,1,.1),.75,.13,1.1),$(E(-2.81,-.36,-2.64),E(-.24,1,-.1),.86,.83,2.3),$(E(3.41,-.69,-3.66),E(.1,1,-.26),.82,.64,2),$(E(.7,-1.21,-4.09),E(-.05,1,-.2),.85,.98,.5)],i=-3.82,a=E(0,-4.66,-.7);function o(n,r){let i=E(j(Math.round(n.x/1.38),-2,2)*1.38,a.y,a.z),o=n.clone().add(E(t(-.46,.34),-(n.y-a.y)*.79,t(-.2,.21)));e.tube(L(i,o,n,15),r,P(7771463),F.Stem,10)}r.forEach(e=>o(e.base,.036));let s=E(-1.63,-.71,.08);o(s,.033);let c=P(9742397);e.tube([s,s.clone().add(E(0,.38,0))],e=>.04+e**.62*.27,c,F.Receptacle,24),e.oval(s.clone().add(E(0,.38,0)),E(.311,.029,.311),c,F.Receptacle,26);for(let t=0;t<20;t++){let n=s.clone().add(k(t*2.4,Math.sqrt(t)*.057,.404));e.oval(n,E(.041,.019,.041),P(4808227),F.Pollen,8)}for(let r=0;r<18;r++){let a=2.4*r,s=t(1.21,1.92),c=k(a,t(2.3,5.1),r%3==0?-3.774:t(-3.31,-1.51));c.z-=1.34,r===0&&c.set(-1.55,-1.55,.22),r===1&&c.set(1.56,-1.44,.4),r===2&&c.set(-.46,-1.26,-2.69),o(c,.033);let l=c.y<-3.71?0:t(-.43,.51),u=P(1791298).lerp(P(9353800),t(0,.85));function d(e,t){let n=e*O,o=.65*Q(4*n+a)+.32*ti(7*n+r)+.13*Q(13*n),u=s*t*(1+.043*o+.006*Q(19*n)),d=.09*o*t**3+.007*ti(n*22)*t;return k(n,u,Math.max(i-c.y,(.19*t**.54+d+l*t*Q(n))*s)).add(c)}if(e.grid(r<3?136:82,r<3?15:7,F.Pad,r,-1-r,(e,t)=>({p:d(e,t),tint:u,occlusion:.55+.45*t})),r<5)for(let n=0;n<15;n++){let n=d(t(),t(.11,.92)),i=t(.01,.061);e.oval(n,E(i,i,i),u,F.Drop,15,D,r,-1-r)}n.push(ri(c,s*2.74,1.08,.54))}return{stems:e.finish(),flowers:r,leaves:n,ground:i,roots:tr(a,1.38,!0),whole:ri(E(0,-1.65,-1.26),10.8,.33),rootView:ri(a,7.32,.22)}}function si(){let e=N(725),t=new I,n=[],r=E(4.1,-30,-16.2),i=E(2.1,-17.4,-15.5),a=P(5715753),o=P(9196091),s=P(0xa35b47),c=[],l=L(r,E(5.87,-21.5,-17.7),i,16);t.tube(l,e=>1.28-.69*e+.28*Math.exp(-e*11)+.084*ti(11*e),a,F.Bark,26);for(let e=0;e<7;e++){let n=e*2.39,i=r.clone().add(k(n,2.9+.52*Q(n),-.19)),o=r.clone().add(k(n+.12,.91,.35));t.tube(L(l[3],o,i,7),e=>.7-.49*e,a,F.Bark,8,e)}function u(e,n){c.push(n);let r=n.base,i=r.clone().addScaledVector(n.axis,-.52*n.size),a=c.length<8;t.tube(L(e,i,r,a?6:2),n.size*.029,s,F.Stem,a?8:4)}let d=E(.38,.43,-1.06),f=L(i,E(8.8,-3.2,-8.42),d,28);t.tube(f,e=>A(.76,.091,e),a,F.Bark,14),u(d,$(E(),E(-.08,.45,1))),u(d,$(E(-1.17,.58,-.73),E(-.68,.38,.62),.76,.93,1)),u(d,$(E(.97,.89,-.82),E(.31,.87,.32),.68,.62,2)),u(d,$(E(.11,1.25,-1.41),E(-.21,1,.12),.71,.18)),u(f[26],$(E(1.21,-.52,-.31),E(.28,-.58,.84),.8,1,.28)),u(f[26],$(E(1.75,-.02,-.79),E(.66,.31,.41),.68,.29)),ii(t,n,f[26],E(1.77,-.33,.32),.49,.48,!0,!0);let p=[],m=c.map(({base:e,axis:t,size:n})=>({center:e.clone().addScaledVector(t,.28*n),size:n}));function h(t,n,r){let i=e(2.1,4.2);for(let a=0;a<i;a++){let i=r+a*2.39,o=k(i,1,e(-.94,.74)).normalize(),s=t.clone().addScaledVector(o,n*e(.86,1.24)),c=$(s,o,n*e(.68,1.1),e()<.16?.24:e(.72,1),i),l=s.clone().addScaledVector(o,.28*c.size);m.some(e=>e.center.distanceToSquared(l)<(.59*(e.size+c.size))**2)||(m.push({center:l,size:c.size}),u(t,c))}e()<.28&&p.push({at:t,size:n,angle:r})}function g(n,r){for(let i=0;i<7;i++){let s=n[Math.floor((n.length-1)*(.26+.12*i))],c=r+2.4*i,l=s.clone().add(k(c,e(2.6,5.8),e(-.62,5.92))),u=L(s,s.clone().lerp(l,.48).add(k(c+1.21,.83,.44)),l,7);t.tube(u,e=>A(.22,.043,e),o,F.Bark,7);for(let n=0;n<5;n++){let r=u[2+n],i=r.clone().add(k(c+n*2.32,e(.98,2.8),e(-1,2.02)));t.tube([r,i],e=>.07-e*.041,a,F.Bark,5),h(i,e(.32,.63),c+n),e()<.86&&h(r.clone().lerp(i,e(.32,.62)),e(.26,.57),c+n+.94)}h(l,.51,c)}}for(let n=0;n<12;n++){let r=2.4*n+.57,o=l[Math.min(16,8+Math.round(n*.81))],s=17-n*1.13+e(-1.38,1.38),c=i.clone().add(k(r,s,e(3.5,7)+n*1.12));c.z=Math.min(c.z,-6.22);let u=L(o,o.clone().add(k(r+.26,s*.38,e(4.1,9.34))),c,15);for(let e=1;e<15;e++)u[e].add(k(r+1.45,.43*Q(e*.69+n),.28*ti(e*.9+n)));t.tube(u,e=>A(.57,.082,e),a,F.Bark,12,r),g(u,r)}g(f.slice(0,22),.75);let _=E();for(let{at:e,size:r,angle:i}of p){let a=m.filter(t=>t.center.distanceToSquared(e)<(2.6*r+t.size)**2),o,s=.46;for(let t=0;t<10;t++){let n=k(i+1.2+t*2.4,r*1.92,r*(.48+.85*Q(t*1.7))),c=n.lengthSq(),l=1/0;for(let t of a){_.copy(t.center).sub(e);let i=j(_.dot(n)/c),a=r*(.05+.54*Q(i*ni)+.23*i*i);if((l=Math.min(l,(_.addScaledVector(n,-i).length()-a)/t.size))<=s)break}if(l>s&&(o=n,s=l),s>.85)break}o&&ii(t,n,e,o,r*.53,i,!1,!0)}return{stems:t.finish(),flowers:c,leaves:n,ground:r.y,roots:tr(r,7.23),whole:ri(E(2.6,-11.2,-14.2),49.4,.036),rootView:ri(r.clone().add(E(0,-2.6,0)),21)}}function ci(e,t=0){if(e!==`rose`&&e!==`lotus`&&e!==`cherry`)return ei[e](t);let n=e===`rose`?ai():e===`lotus`?oi():si();return n.flowers.forEach((e,t)=>{e.id=t}),n}var li=`uniform sampler2D radiance;
uniform vec3 sunlight, sunDir, ambient;
uniform float exposure, studio, speciesId, hasSky, habitatYaw;
uniform mat4 shadowVP;

uniform sampler2D shadowDepth;
uniform float shadowUnit, shadowRange;


float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 ip = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(ip), hash(ip+vec2(1.,0.)), f.x),
             mix(hash(ip+vec2(0.,1.)), hash(ip+1.), f.x), f.y);
}

vec2 spherical(vec3 dir) {
  return vec2(atan(dir.z, dir.x) * 0.15915494, asin(clamp(dir.y, -1., 1.)) * 0.31830989 + .5);
}
vec3 environment(vec3 dir, float mip) {
  vec2 uv = spherical(dir);
  uv.x += habitatYaw;
  vec3 hdr = textureLod(radiance, uv, mip).rgb;
  vec3 fallback = mix(vec3(.027,.078,.043), vec3(.64,.84,.89), smoothstep(-.22,.49,dir.y));
  return mix(fallback, hdr, hasSky);
}

// A soft shoulder keeps sunlit petal edges luminous without clipping their hue.
vec3 develop(vec3 rgb) {
  vec3 x = max(vec3(0.), rgb * exposure);
  vec3 curved = (x * (2.36 * x + .112)) / (x * (2.12 * x + .89) + .193);
  return pow(max(vec3(0.), curved), vec3(.5));
}

// Project both sides of each petal into the same light frustum. An occluding
// surface close to this one lets more red light through than a distant one.
vec2 visibility(vec3 pos, float cosine) {
  vec3 q = (shadowVP * vec4(pos,1.)).xyz * .5 + .5;
  float border = smoothstep(.40,.5,max(abs(q.x-.5), abs(q.y-.5)));
  if (border >= 1. || q.z >= 1. || q.z < 0.) return vec2(1.);
  float light = 0., scatter = 0.;
  float slope = .22 + .75 * (1. - abs(cosine));
  float bias = max(.000026, shadowUnit * 1.42 * slope);
  // Contact hardening with a finite emitter. Estimate the blocker distance
  // before filtering so stamens cast a softer shadow than a petal fold.
  float blocked = max(0., q.z - texture2D(shadowDepth, q.xy).x - bias);
  float penumbra = min(.005, .129 * blocked);
  float turn = hash(floor(gl_FragCoord.xy)) * 6.2831853;
  vec2 disk = vec2(cos(turn), sin(turn));
  for (int i = 0; i < 13; i++) {
    disk = mat2(-.7373689,.6754903,-.6754903,-.7373689) * disk;
    vec2 delta = disk * sqrt(float(i)/13.) * (1.68 * shadowUnit + penumbra);
    float dz = q.z - texture2D(shadowDepth, q.xy + delta).x;
    light += 1. - smoothstep(.12 * bias, 1.66 * bias, dz);
    scatter += exp(-5.1 * max(0., dz - bias) * shadowRange);
  }
  return mix(vec2(light, scatter) / 13., vec2(1.), border);
}
`,ui=`attribute vec3 tint;
attribute vec4 form;
attribute vec4 movement;
attribute vec2 life;
#ifdef COROLLA
  attribute vec3 budP;
  attribute vec3 budN;
  attribute vec3 halfP;
  attribute vec3 halfN;
#endif
uniform float clockTime, breeze, ground, progress, otherProgress, chosen, isolate, inspection;
uniform float spread, speciesId, peelCount, chosenPetal;
varying float objectId;
varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;

void main() {
  vec3 p = position;
  vec3 n = normal;
  objectId = form.w < 0. ? 32767. - form.w : 0.;
  pigment = tint;
  tex = uv;
  detail = form;
  #ifdef COROLLA
    objectId = life.x + 1.;
    bool mainBloom = abs(life.x - chosen) < 0.5;
    #ifdef SECONDARY
      if (mainBloom) { gl_Position = vec4(2., 2., 2., 1.); return; }
    #endif
    float amount = (mainBloom || isolate < 0.5) ? progress : otherProgress;
    float exposed = mainBloom && isolate > .5 ? 1. : life.y;
    if (inspection > 0.5) {
      if ((inspection == 2. && form.w != chosenPetal) ||
          (inspection == 3. && form.w > 0. && form.w <= peelCount)) {
        gl_Position = vec4(2., 2., 2., 1.); return;
      }
      amount = 1.;
      exposed = 1.;
    }
    float delay = movement.w + (mainBloom ? 0. : (1. - life.y) * 0.18);
    float t = clamp((amount - delay) / (1. - delay), 0., 1.) * exposed;
    float early = max(0., 1. - 2. * t);
    float late = max(0., 2. * t - 1.);
    float mid = 1. - early - late;
    p = budP * early + halfP * mid + position * late + movement.xyz * spread;
    n = budN * early + halfN * mid + normal * late;
    if (form.x == 3.) {
      float curl = 0.005 * breeze * sin(1.47 * clockTime + form.z * 31.);
      p += vec3(.37, .81, .46) * curl * uv.y * uv.y;
      pigment *= .84 + .16 * smoothstep(0., .68, t);
      if (speciesId == 0. && peelCount == 5.)
        pigment = mix(vec3(1., .89, .47), mix(pigment,vec3(.92,.18,.24),.39 * uv.y), t*t);
    }
  #endif
  if (form.x == 12.) {
    float a = clockTime * 1.44 + life.x;
    mat2 flutter = mat2(cos(a),sin(a),-sin(a),cos(a));
    p.yz = flutter * p.yz;
    p.xy = flutter * p.xy;
  }
  vec3 wc = (instanceMatrix * vec4(p, 1.)).xyz;
  if (form.x == 12.) {
    // Wrap the whole petal together, even when only its tip has landed.
    float anchor = instanceMatrix[3].y;
    float fall = clockTime * (1.29 + .12 * sin(life.x));
    wc.y += ground + mod(anchor - ground - fall, 38.) - anchor;
    wc.x += sin(clockTime * 1.3 + life.x) + .42 * sin(clockTime * 2.1 + wc.y);
    wc.z += .68 * cos(clockTime * .72 + life.x);
  }
  float strength = smoothstep(0., 4., wc.y - ground);
  float wind = clockTime * .94 + wc.z * .37 + wc.x * .21;
  wc.x += strength * breeze * (.028 * sin(wind) + .015 * cos(1.71 * wind + .3 * wc.y));
  wc.z += strength * breeze * .017 * cos(wind * 1.24);
  if (form.x == 2. || form.x == 8. || form.x == 9.) {
    wc.y += breeze * .016 * uv.y * sin(wind * 1.92 + form.z);
  }
  world = wc;
  nrm = mat3(instanceMatrix) * n;
  gl_Position = projectionMatrix * viewMatrix * vec4(wc, 1.);
}
`,di=`varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;
uniform float haze;
uniform bool picking, reflecting, tigerSpots, mottled;
uniform float ground;
varying float objectId;

float leafVeins(vec2 p) {
  float x = abs(p.x * 2. - 1.);
  float curve = p.y - x * .16 + x*x*.054;
  float branches = abs(fract(curve * 9. + .5) - .5);
  float web = abs(fract((curve * 7. + x * .88) * 5.1) - .5);
  return exp(-x * 93.) + exp(-branches * 31.) * .56 * (1. - x) +
    .18 * exp(-web * 17.);
}

void main() {
  if (reflecting && world.y < ground) discard;
  if (picking) {
    gl_FragColor = vec4(mod(objectId, 256.), floor(objectId / 256.), max(detail.w, 0.), 255.) / 255.;
    return;
  }
  float kind = floor(detail.x + .5);
  vec3 V = normalize(cameraPosition - world);
  vec3 N = normalize(nrm);
  if (dot(N, V) < 0.) N = -N;
  vec3 H = normalize(V + sunDir);
  float q = dot(N, sunDir);
  vec2 shadow = visibility(world, q);
  float ndv = max(0., dot(N, V));
  float fresnel = pow(1. - ndv, 3.3);
  float spec = .08, power = 48., through = .08;
  float rough = .06, glint = 0.;
  vec3 albedo = pigment;
  float occlusion = detail.y;
  float seed = detail.z;
  vec2 uv = tex;
  vec2 p = world.xy + world.z * vec2(.38, .67);
  float grain = noise(p * 740.) - .5;
  if (kind == 3. || kind == 12.) {
    float u = uv.x * 2. - 1.;
    float v = uv.y;
    float margin = min(v, min(1.-v, .5 - abs(uv.x - .5)));
    float line = u * (1. - .24 * v) + .046 * sin(9. * v + seed * 9. + u * 5.);
    float wrinkle = noise(vec2(line * 14., v * 1.8) + seed * 82.) - .5;
    float fine = noise(vec2(line * 65., v * 4.1)) - .5;
    float tributary = noise(vec2(uv.y * 8., u * 14. + .32 * v)) - .5;
    float capillary = pow(abs(sin(line * 35. + 1.4 * wrinkle + tributary * .75)), 25.);
    capillary *= .14 + .86 * (1. - smoothstep(.24, .9, v));
    float fineRidge = sin(line * 136. + v * 2. + fine * 2.);
    albedo *= 1. + .017 * fineRidge + (.04 + .028 * u) * tributary;
    float thin = 1. - smoothstep(.0,.027,margin);
    albedo *= 1. + wrinkle*.121 + fine*.087 + grain*.061 + thin*.09;
    if (tigerSpots && kind == 3.) {
      vec2 field = vec2(u * 5.4, v * 20.);
      vec2 cell = floor(field);
      float spot = hash(cell + seed);
      vec2 center = vec2(hash(cell + 5.7), hash(cell + 1.3)) * .57 + .215;
      float mark = length((fract(field) - center) * vec2(1., .75));
      float fleck = (1. - smoothstep(.07, .17, mark)) * step(.52,spot) *
        smoothstep(.11,.21,v) * (1. - smoothstep(.62,.83,v + .17*abs(u)));
      albedo = mix(albedo,vec3(.24,.035,.021),fleck);
    }
    albedo.gb *= 1. - capillary * .096;
    albedo += vec3(.023,.028,.021) * thin;
    N = normalize(N + vec3(fine + wrinkle*.7, wrinkle - fine, grain) * .068);
    spec = .102;
    power = 27.;
    rough = .052;
    through = .65 + .22 * thin;
    glint = .039 * thin + fresnel * .052;
  } else if (kind == 2. || kind == 8. || kind == 5.) {
    float vein = leafVeins(uv);
    if (kind == 2. && seed == -11.) {
      float x = abs(uv.x - .5);
      vein = exp(-x * 145.) + .13 * pow(.5 + .5*cos(uv.x*161. + uv.y), 8.);
      if (mottled) albedo = mix(albedo,vec3(.59,.68,.59),.7 * smoothstep(.47,.68,noise(uv*vec2(9.,21.))));
    }
    if (kind == 8.) {
      float line = abs(fract(uv.x * 22. + .5) - .5);
      vein = exp(-line * (12. + 56. * uv.y)) + .22 * exp(-line * 6.);
    }
    float cells = noise(uv * vec2(38., 27.) + seed) - .5;
    albedo = mix(albedo, vec3(.62,.78,.30), .68 * vein);
    albedo *= 1. + cells * .17 + grain * .14;
    spec = .124;
    power = seed == -12. ? 132. : 66.;
    if (seed == -12.) spec = .29;
    through = .36;
    N = normalize(N + vec3(cells, -cells, grain) * .138 + vec3(vein*.09, 0., 0.));
  } else if (kind == 1. || kind == 0.) {
    float ridges = noise(uv * vec2(38., 6.) + seed) - .5;
    float cracks = noise(uv * vec2(92., 18.)) - .5;
    albedo *= 1. + (ridges * .47 + cracks * .25 + grain * .13) * (kind == 0. ? .4 : 1.);
    power = 18.;
    spec = .033;
  } else if (kind == 4. || kind == 11. || kind == 7.) {
    spec = .18;
    through = .33;
    albedo *= 1. + grain * .12;
  } else if (kind == 6.) {
    // Water/air boundary with a tinted transmitted lobe and inverted
    // caustic over the host surface. The sky is reflected only at the rim.
    vec3 reflected = environment(reflect(-V, N), 1.);
    vec3 bent = refract(-V, N, .749);
    float facing = clamp(dot(N, sunDir), -1., 1.);
    float rim = .021 + .77 * pow(1. - ndv, 4.);
    float caustic = pow(clamp(dot(bent, sunDir) * 1.9 + .36, 0., 1.), 3.);
    float lower = smoothstep(.05, .78, -facing) * smoothstep(.12, .56, ndv);
    vec3 water = albedo * albedo * (ambient * .65 + sunlight * (.1 + .14 * ndv + lower * 1.22));
    water += (caustic * .13 + .21 * lower) * sunlight;
    water = mix(water, min(reflected,vec3(3.4)) * (ambient+sunlight), rim);
    vec3 specular = sunlight * (4.7 * pow(max(dot(N,H), 0.), 152.) + .29 * pow(max(dot(N,H), 0.), 16.));
    specular += .54 * ambient * pow(max(dot(N, normalize(V + vec3(-.73, .66, 0.))),0.),28.);
    water += .53 * fresnel * ambient + specular;
    gl_FragColor = vec4(develop(water), 1.);
    return;
  }
  float diffuse = max(0., (dot(N,sunDir) + .18) / 1.18);
  float back = max(0., -dot(N,sunDir));
  float highlight = pow(max(dot(N,H),0.), power);
  vec3 sky = ambient * (.79 + .35 * N.y) * occlusion;
  vec3 rgb = albedo * albedo;
  vec3 velvet = kind == 3. ? vec3(1., .48, .57) : vec3(1., .98, .79);
  vec3 wrap = mix(velvet, vec3(1.), shadow.y);
  vec3 key = sunlight * (diffuse * (.32 * shadow.y + .68 * shadow.x)
             + through * (.15 + .78 * back) * (.12 + .88 * shadow.y) * velvet);
  vec3 lit = rgb * (sky * wrap + key * occlusion) +
    sunlight * (highlight * spec * (.16 + .84 * shadow.x) + rough * fresnel * .28);
  lit += ambient * glint;
  if (kind == 3. || kind == 12.) {
    lit *= vec3(1.1, .94, .98) * (.93 + .14 * shadow.x);
    lit += .135 * sunlight * rgb * velvet * (.65 + .35 * shadow.y) * occlusion;
    lit += .016 * sunlight * vec3(1., .45, .39) * pow(tex.y, 3.);
    lit.gb *= .89 + .11 * shadow.y;
  } else if (kind == 2. || kind == 8. || kind == 5. || kind == 0.) {
    lit *= vec3(.28,.45,.76);
  }
  float fog = 1. - exp(-haze * max(0., distance(world, cameraPosition) - 5.));
  lit = mix(lit, ambient * vec3(.17,.32,.24), fog);
  gl_FragColor = vec4(develop(lit), 1.);
}
`,ea=`varying vec2 tex;
void main() {
  tex = uv;
  gl_Position = vec4(position.xy, 1., 1.);
}
`,ta=`uniform sampler2D image, depths;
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
`,na={rose:`garden`,lotus:`pond`,cherry:`meadow`,sunflower:`meadow`,tulip:`garden`,lily:`garden`,hydrangea:`pond`,chrysanthemum:`meadow`,peony:`garden`,orchid:`pond`,plum:`meadow`,camellia:`garden`},ra={rose:.23,lotus:.53,cherry:.42,sunflower:.09,tulip:.38,lily:.67,hydrangea:.96,chrysanthemum:.25,peony:.54,orchid:.83,plum:.12,camellia:.41},ia={morning:[[.61,.79,.19],[1.69,1.38,1.09],[.31,.337,.39]],day:[[-.38,.93,.46],[1.37,1.26,1.14],[.43,.49,.57]],dusk:[[.82,.35,-.45],[1.55,.639,.25],[.35,.254,.271]],night:[[-.73,.67,-.2],[.151,.205,.359],[.057,.09,.169]],studio:[[-.54,.76,.7],[.97,.95,.91],[.59,.62,.62]]};function aa(){return{mirror:{value:null},reflecting:{value:!1},waterReflection:{value:!1},radiance:{value:null},hasSky:{value:0},speciesId:{value:0},habitatYaw:{value:0},winter:{value:!1},tigerSpots:{value:!1},mottled:{value:!1},sunlight:{value:E()},ambient:{value:E()},sunDir:{value:E()},studio:{value:0},exposure:{value:1},haze:{value:.012},scenery:{value:1},ground:{value:0},origin:{value:E()},pond:{value:!1},clockTime:{value:0},breeze:{value:1},progress:{value:1},otherProgress:{value:1},isolate:{value:0},inspection:{value:0},picking:{value:!1},chosenPetal:{value:1},chosen:{value:0},spread:{value:0},peelCount:{value:0},depthAmount:{value:1},rayMatrix:{value:new w},mainVP:{value:new w},shadowVP:{value:new w},shadowUnit:{value:0},shadowRange:{value:0},shadowDepth:{value:null}}}function oa(e){return new v(e,e,{depthTexture:new g(e,e)})}var sa=class{canvas;renderer;lens=new et;scene=new S;composite=new S;lightCamera=new ee(-1,1,1,-1,.1,30);screen=new f(2,2);sceneBuffer=oa(2);field=new v(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:d});pickBuffer=new v(1,1);lightBuffer=oa(512);pondBuffer=new v(1,1);reflected=new s;planeTransform=new w;params=aa();optics={image:{value:this.sceneBuffer.texture},depths:{value:this.sceneBuffer.depthTexture},aperture:{value:0},distanceToFocus:{value:5},vignette:{value:.51},nearClip:{value:.02},farClip:{value:220},pixel:{value:new _}};backdrop=new i(this.screen,new c({uniforms:this.params,vertexShader:ea,fragmentShader:li+`varying vec2 tex;
uniform mat4 rayMatrix, mainVP;
uniform float ground, depthAmount, clockTime, scenery;
uniform bool pond, waterReflection, winter;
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
  float lift = speciesId == 2. ? .5 : .28;
  if (winter) {
    garden = mix(garden, vec3(.73,.84,.94) * intensity, .65) + vec3(.047,.071,.098);
  }
  vec3 sky = (garden * .36 + vec3(.004,.017,.013)) * (ambient * 1.32 + sunlight * lift);
  vec2 angle = spherical(horizon) * vec2(2., 1.);
  float bokeh = (spores(angle, 41.) * .38 + spores(angle, 69.) * .82 +
     spores(angle, 134.) * .26) * (.095 + .41 * smoothstep(.06,.8,intensity));
  sky *= mix(vec3(1.), vec3(.62,.93,.81), scenery);
  sky += sunlight * bokeh * depthAmount * scenery;
  sky += sunlight * (.24 * pow(max(0., dot(horizon, sunDir)), 5.));
  float sun = pow(max(0., dot(horizon, normalize(vec3(sunDir.x*.55,sunDir.y*.51,-.94)))), 12.);
  float opening = noise(angle * 35. + 54.32) * .56 + noise(angle * 83.83) * .44;
  sky += sun * sunlight * (.09 + .45 * smoothstep(.44,.75,opening));
  float focusLayer = 0.;
  vec4 reflectedPlant = vec4(0.);
  vec3 color = sky;
  float t = (ground - cameraPosition.y) / min(dir.y,-.00001);
  if (dir.y < -.00001 && t > 0.) {
    vec3 groundPoint = cameraPosition + dir * t;
    float radius = length(groundPoint.xz - origin.xz);
    float extent = (speciesId == 2. || winter) ? 64. : 19.;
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
    } else {
      vec2 p = groundPoint.xz;
      float moss = noise(p * .64) * .46 + noise(p * 1.3) * .18 +
        noise(p * 8.1) * .18 + noise(p * 72.) * .18;
      vec3 turf = mix(vec3(.028,.033,.011), vec3(.072,.16,.025), smoothstep(.23,.91,moss));
      if (winter) {
        float frost = smoothstep(.29, .55, moss + .12 * noise(p * .34));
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
  developed = mix(developed, vec3(.036, .102, .089), .16 * scenery);
  gl_FragColor = vec4(developed, focusLayer);
}
`}));prefilter=new c({uniforms:this.optics,vertexShader:ea,fragmentShader:ta+`// Pack the out-of-focus energy and its support together, so downsampling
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
`,depthTest:!1,depthWrite:!1});pass=new i(this.screen,new c({uniforms:{...this.optics,field:{value:this.field.texture}},vertexShader:ea,fragmentShader:ta+`uniform sampler2D field;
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
`,defines:{TAPS:20},depthTest:!1,depthWrite:!1}));materials=[];batches=[];hero;stems;roots;others=[];habitat=[];currentSky;disposed=!1;selected=-1;plant;flower;state;ready=Promise.resolve();clock=0;width=1;height=1;low=!1;adaptiveLow=!1;constructor(t){this.canvas=t,this.renderer=new e({canvas:t,antialias:!1,alpha:!1,powerPreference:`high-performance`}),this.backdrop.frustumCulled=!1,this.backdrop.renderOrder=-4,this.pass.frustumCulled=!1,this.scene.add(this.backdrop),this.composite.add(this.pass)}async lightMap(e){this.currentSky=e;let n=this.params;n.hasSky.value=0;try{let r=await new ne().loadAsync(t(`light/${e}.hdr`));if(this.disposed||this.currentSky!==e){r.dispose();return}r.generateMipmaps=!0,r.minFilter=d,r.wrapS=T,n.radiance.value?.dispose(),n.radiance.value=r,n.hasSky.value=1}catch(e){console.warn(`环境光贴图加载失败，已启用渐变天空。`,e)}}add(e,t=[re],n=!1,r=!1){let i={};n&&(i.COROLLA=1),r&&(i.SECONDARY=1);let a={defines:i,uniforms:this.params,side:2,vertexShader:ui},o=new c({...a,fragmentShader:li+di}),s=new c({...a,colorWrite:!1,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`}),l=ce(e,o,t);return this.materials.push(o,s),this.batches.push({object:l,shader:o,shadow:s}),this.scene.add(l),l}clearModel(){for(let{object:e}of this.batches)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.materials.forEach(e=>e.dispose()),this.batches=[],this.materials=[],this.others=[],this.selected=-1}populate(){this.clearModel();let{species:e,variety:t}=this.state;this.plant=ci(e,t);let{flowers:n,stems:r,roots:i}=this.plant;this.stems=this.add(r),this.roots=this.add(i),this.habitat=er(e,this.plant).map(e=>this.add(e.geo,e.items)),this.flower=dn(e,t,`close`),this.hero=this.add(this.flower.shape,[n[0]],!0);let a=e===`cherry`||e===`plum`?15:5,o=n.slice(0,a);this.others.push(this.add(dn(e,t,`near`).shape,o,!0,!0)),n.length>a&&this.others.push(this.add(dn(e,t,`far`).shape,n.slice(a),!0,!0)),this.currentSky!==na[e]&&(this.ready=this.lightMap(na[e]))}setState(e,t=!0){let n=this.state;this.state=e;let r=!n||n.species!==e.species||n.variety!==e.variety;if(r?(this.populate(),this.params.otherProgress.value=1):e.single&&!n.single&&(this.params.otherProgress.value=n.bloom),e.photographing&&!n?.photographing&&this.lens.stop(),this.selected!==e.selected){this.selected=e.selected;let t=this.plant.flowers[e.selected];se(this.hero,[t]);let[n,r]=this.others;if(r){let e=this.plant.flowers.map(e=>({item:e,distance:e.base.distanceToSquared(t.base)})).sort((e,t)=>e.distance-t.distance).map(e=>e.item);se(n,e.slice(0,n.count)),se(r,e.slice(n.count))}}(r||n.view!==e.view||n.selected!==e.selected||n.leaf!==e.leaf||n.petal!==e.petal||n.section!==e.section||n.info!==e.info)&&this.reframe(t&&!r),n&&n.quality===e.quality||this.resize(this.width,this.height)}reframe(e=!0){this.lens.aim(ue(this.state,this.plant,this.flower,this.width/this.height),e)}resize(e,t,n=!1){let{quality:r}=this.state;this.width=Math.max(e,1),this.height=Math.max(t,1);let i=Math.min(e,t)<560;this.low=!n&&(r===`low`||r===`auto`&&(this.adaptiveLow||i&&navigator.hardwareConcurrency<=4));let a=n||r===`high`,o=this.low?62e4:a?45e5:205e4,s=n?1:Math.min(Math.max(1,devicePixelRatio),this.low?1:a||i?2:1.5,Math.sqrt(o/(e*t))),c=Math.max(1,Math.round(this.width*s)),l=Math.max(1,Math.round(this.height*s));this.renderer.setSize(c,l,!1);let u=Math.min(this.renderer.capabilities.maxSamples,c*l>45e5?2:4),d=Math.min(u,this.low?0:a?4:2);d!==this.sceneBuffer.samples&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=d),this.sceneBuffer.setSize(c,l),this.field.setSize(Math.ceil(c/2),Math.ceil(l/2));let f=this.low?640:a?2048:1280;this.lightBuffer.setSize(f,f),this.params.shadowUnit.value=1/f,this.params.shadowDepth.value=this.lightBuffer.depthTexture,this.optics.pixel.value.set(1/c,1/l);let p=this.low?10:a?36:21;p!==this.pass.material.defines.TAPS&&(this.pass.material.defines.TAPS=p,this.pass.material.needsUpdate=!0)}adjust(){let{species:e,view:t,section:r,light:i,intensity:a,azimuth:o,focus:s,depth:c}=this.state,l=this.params,u=this.lens.camera,d=t===`structure`,f=d&&r===`roots`;this.hero.visible=!f,this.stems.visible=!d||f,this.roots.visible=f,this.others.forEach(e=>{e.visible=!d}),this.habitat.forEach((e,t)=>{e.visible=!d&&i!==`studio`&&(t===2||this.lens.pose.height>4.3||this.lens.pose.pitch>.76)});let[p,m,h]=ia[i];l.sunDir.value.fromArray(p).normalize().applyAxisAngle(D,o*Math.PI/180),l.sunlight.value.fromArray(m),l.ambient.value.fromArray(h),l.exposure.value=a,l.speciesId.value=n.indexOf(e),l.habitatYaw.value=ra[e],l.winter.value=e===`plum`,l.tigerSpots.value=e===`lily`&&this.state.variety===0,l.mottled.value=e===`orchid`&&this.state.variety===1,l.pond.value=e===`lotus`,l.studio.value=+(i===`studio`||d),l.clockTime.value=this.clock,l.breeze.value=+(this.state.wind&&!d),l.haze.value=t===`plant`||d?.002:.014,l.ground.value=this.plant.ground,l.origin.value.copy(this.plant.whole.point),l.progress.value=this.state.bloom,l.isolate.value=+this.state.single,l.chosen.value=this.selected,l.chosenPetal.value=this.state.petal,l.inspection.value=d?{spread:1,petal:2,heart:3,roots:0}[r]:0;let g=e===`camellia`&&this.state.variety?15:e===`lotus`||e===`cherry`&&this.flower.petals>5?2:0;l.peelCount.value=this.flower.petals-g,l.spread.value=+(d&&r===`spread`),l.rayMatrix.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse),l.mainVP.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let _=this.lens;l.depthAmount.value=c,l.scenery.value=Math.min(1,4/this.lens.pose.height),this.optics.nearClip.value=u.near,this.optics.farClip.value=u.far,this.optics.aperture.value=d?0:c*this.sceneBuffer.height*(t===`plant`?.017:.043),this.optics.distanceToFocus.value=Math.max(.1,_.distance+_.pose.focus+_.distance*s);let v=this.lightCamera,y=Math.max(1.62,_.pose.height*.94);v.position.copy(_.pose.point).addScaledVector(l.sunDir.value,y*2.5),v.lookAt(_.pose.point),v.left=v.bottom=-y,v.top=v.right=y,v.far=y*5,v.updateProjectionMatrix(),v.updateMatrixWorld(),l.shadowRange.value=v.far-v.near,l.shadowVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}drawPond(){let{renderer:e,pondBuffer:t,params:n,state:r}=this,i=this.lens.camera;if(n.waterReflection.value=r.species===`lotus`&&!this.low&&!n.studio.value&&i.position.y>this.plant.ground,!n.waterReflection.value)return;let a=r.quality===`high`?.65:.46;t.setSize(Math.max(1,Math.round(this.sceneBuffer.width*a)),Math.max(1,Math.round(this.sceneBuffer.height*a)));let o=this.planeTransform.makeScale(1,-1,1).setPosition(0,2*this.plant.ground,0),s=this.reflected;s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1,s.matrixWorld.multiplyMatrices(o,i.matrixWorld),s.matrixWorldInverse.multiplyMatrices(i.matrixWorldInverse,o),s.projectionMatrix.copy(i.projectionMatrix),n.reflecting.value=!0,e.setRenderTarget(t),e.setClearAlpha(0),e.render(this.scene,s),e.setClearAlpha(1),n.reflecting.value=!1,n.mirror.value=t.texture}prepare(e){let{roam:t,view:n,photographing:r}=this.state;this.lens.update(this.width,this.height,e,this.clock,t&&n!==`structure`&&!r),this.adjust()}render(e,t=0){this.state.paused||(this.clock+=t),this.prepare(e);let{renderer:n,scene:r}=this;this.backdrop.visible=!1;for(let e of this.batches)e.object.material=e.shadow;n.setRenderTarget(this.lightBuffer),n.render(r,this.lightCamera);for(let e of this.batches)e.object.material=e.shader;this.drawPond(),this.backdrop.visible=!0,n.setRenderTarget(this.sceneBuffer),n.render(r,this.lens.camera),this.optics.aperture.value>0&&(n.setRenderTarget(this.field),this.composite.overrideMaterial=this.prefilter,n.render(this.composite,this.lens.camera),this.composite.overrideMaterial=null),n.setRenderTarget(null),n.render(this.composite,this.lens.camera)}pick(e,t){this.prepare(performance.now());let n=this.lens.camera.clone(),{offsetX:r=0,offsetY:i=0}=n.view??{},a=this.state.view===`plant`?this.width<620?9:6:2,o=a*2+1;this.pickBuffer.setSize(o,o),n.setViewOffset(this.width,this.height,e+r-a,t+i-a,o,o);let s=new Uint8Array(4*o*o);this.params.picking.value=!0,this.backdrop.visible=!1;try{this.renderer.setRenderTarget(this.pickBuffer),this.renderer.render(this.scene,n),this.renderer.readRenderTargetPixels(this.pickBuffer,0,0,o,o,s)}finally{this.params.picking.value=!1,this.backdrop.visible=!0,this.renderer.setRenderTarget(null)}let c=0,l=0,u=1/0;for(let e=0;e<o*o;e++){let t=s[4*e]+256*s[4*e+1];if(t===0)continue;let n=(e%o-a)**2+(Math.floor(e/o)-a)**2;n<=a**2&&n<u&&(c=t,u=n,l=s[4*e+2])}return c>=32768&&c-32768<this.plant.leaves.length?{leaf:c-32768}:c&&c<=this.plant.flowers.length?{flower:c-1,petal:l}:{}}labelPoints(){let e=ie(this.plant.flowers[this.selected]);return this.flower.labels.map(({name:t,point:n})=>{let r=n.clone().applyMatrix4(e).project(this.lens.camera);return{name:t,x:(r.x+1)*this.width*.5,y:(1-r.y)*this.height*.5}})}dispose(){this.disposed=!0,this.clearModel(),this.params.radiance.value?.dispose(),this.screen.dispose(),this.backdrop.material.dispose(),this.pass.material.dispose(),this.prefilter.dispose(),this.field.dispose(),this.pondBuffer.dispose(),this.lightBuffer.dispose(),this.sceneBuffer.dispose(),this.pickBuffer.dispose(),this.renderer.dispose()}},ca=([e,t])=>Math.hypot(e.x-t.x,e.y-t.y),la=([e,t])=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),ua=class{canvas;eventsOut;garden;contacts=new Map;events=new AbortController;observer;start;drag=!1;lastTime=0;animation=0;dirty=!0;visible=!0;budget=new te;waited=!1;reported=!1;reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches;gone=!1;loading=!1;sync;restore;constructor(e,t,n){this.canvas=e,this.eventsOut=n,this.garden=new sa(e),this.syncState(t),this.size();let r={signal:this.events.signal};e.addEventListener(`pointerdown`,this.down,r),e.addEventListener(`pointermove`,this.move,r),e.addEventListener(`pointerup`,this.up,r),e.addEventListener(`pointercancel`,this.cancel,r),e.addEventListener(`contextmenu`,e=>e.preventDefault(),r),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(Math.max(-.4,Math.min(.4,e.deltaY*.0012))))},{...r,passive:!1}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.gone=!0,this.eventsOut.lost()},r),document.addEventListener(`visibilitychange`,this.invalidate,r),this.observer=new ResizeObserver(this.size),this.observer.observe(e)}syncState(e){let t=this.garden.state,n=!t||t.species!==e.species;if(n&&(this.restore=void 0),!n&&t.view===`plant`&&e.view!==`plant`){let e=this.garden.lens.pose;this.restore={...e,point:e.point.clone()}}this.garden.setState(e,!this.reduced),!n&&e.view===`plant`&&t.view!==`plant`&&this.restore&&(this.garden.lens.aim(this.restore,!this.reduced,!0),this.restore=void 0),n&&(this.loading=!0,this.reported=!1,this.garden.ready.then(()=>{this.gone||this.garden.state.species!==e.species||(this.loading=!1,this.invalidate())})),this.invalidate()}setVisible(e){this.visible=e,e&&this.invalidate()}enqueue(){!this.animation&&!this.gone&&this.visible&&!document.hidden&&(this.animation=requestAnimationFrame(this.tick))}invalidate=()=>{this.dirty=!0,this.enqueue()};size=()=>{let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.garden.resize(e,t),this.garden.reframe(!1),this.restore=void 0,this.invalidate())};tick=e=>{if(this.animation=0,this.gone||!this.visible||document.hidden)return;let{lens:t,state:n,renderer:r}=this.garden,i=e-this.lastTime,a=!n.paused&&n.view!==`structure`&&(n.wind||n.roam&&t.idle||n.species===`cherry`||n.species===`lotus`);(a||t.animating)&&this.enqueue();let o=r.getContext();if(this.sync){if(o.clientWaitSync(this.sync,0,0)===o.TIMEOUT_EXPIRED){i>35&&(this.waited=!0),this.enqueue();return}if(o.deleteSync(this.sync),this.sync=null,n.quality===`auto`){let e=this.budget.sample(i,this.waited);e!==this.garden.adaptiveLow&&(this.garden.adaptiveLow=e,this.garden.resize(this.garden.width,this.garden.height),this.dirty=!0)}this.waited=!1}!this.dirty&&!t.animating&&(!a||i<32)||(this.garden.render(e,Math.min(i,110)/1e3),this.sync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),this.lastTime=e,this.dirty=!1,!this.loading&&!this.reported&&(this.eventsOut.ready(),this.reported=!0),n.view===`structure`&&n.section===`spread`&&this.eventsOut.project(this.garden.labelPoints()))};down=e=>{(e.button===0||e.button===2)&&(this.canvas.setPointerCapture(e.pointerId),this.garden.lens.stop(),this.start={x:e.clientX,y:e.clientY},this.contacts.set(e.pointerId,this.start),this.drag=this.contacts.size>1||e.button===2)};move=e=>{let t=this.contacts.get(e.pointerId);if(!t||!this.start||!this.drag&&Math.hypot(e.clientX-this.start.x,e.clientY-this.start.y)<5)return;this.drag=!0;let n=[...this.contacts.values()];this.contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});let r=this.garden.lens;if(n.length===2){let e=[...this.contacts.values()],t=la(n),i=la(e);r.zoom(ca(n)/Math.max(1,ca(e))),r.pan(i.x-t.x,i.y-t.y,this.garden.height)}else e.shiftKey||e.buttons===2?r.pan(e.clientX-t.x,e.clientY-t.y,this.garden.height):r.orbit(e.clientX-t.x,e.clientY-t.y);this.invalidate()};cancel=e=>{this.contacts.delete(e.pointerId)};up=e=>{if(this.contacts.delete(e.pointerId)&&!this.drag){let t=this.canvas.getBoundingClientRect();this.eventsOut.tap(this.garden.pick(e.clientX-t.left,e.clientY-t.top))}};reset(){this.garden.reframe(!this.reduced),this.invalidate()}zoom(e){this.garden.lens.zoom(e),this.invalidate()}orbit(e,t){this.garden.lens.orbit(e,t),this.invalidate()}async photo(){let e=this.garden,{width:t,height:n}=e,r=2560/Math.max(t,n);try{return e.resize(Math.round(t*r),Math.round(n*r),!0),e.render(performance.now()),new Promise((e,t)=>this.canvas.toBlob(n=>n?e(n):t(Error(`无法编码图片`)),`image/png`))}finally{e.resize(t,n),this.invalidate()}}dispose(){this.gone=!0,this.events.abort(),cancelAnimationFrame(this.animation),this.observer.disconnect(),this.sync&&this.garden.renderer.getContext().deleteSync(this.sync),this.garden.dispose()}};export{ua as Viewer};