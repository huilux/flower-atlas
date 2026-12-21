import{t as e}from"./three-webgl-DlqoJ7q3.js";import{n as t,t as n}from"./index-DZCpg-pk.js";import{A as r,B as i,C as a,I as o,J as s,Jt as c,N as l,O as u,P as d,X as f,Z as p,_ as m,a as h,b as g,cn as _,fn as v,g as y,k as b,ln as x,q as S,qt as C,w,z as T,zt as ee}from"./three-core-CMZwUKQK.js";var E=class{slow=0;fast=0;low=!1;sample(e,t){return this.low?(this.fast=!t&&e<24?this.fast+1:0,this.fast>=180&&(this.low=!1,this.slow=0)):(this.slow=t&&e>50?this.slow+1:Math.max(0,this.slow-1),this.slow>=6&&(this.low=!0,this.fast=0)),this.low}},D=class extends y{constructor(e){super(e),this.type=u}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},s=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=m.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=m.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=m.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=m.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let d=r(c),f=d.width,p=d.height,h=i(c.subarray(c.pos),f,p),g,_,v;switch(this.type){case w:v=h.length/4;let e=new Float32Array(v*4);for(let t=0;t<v;t++)a(h,t*4,e,t*4);g=e,_=w;break;case u:v=h.length/4;let t=new Uint16Array(v*4);for(let e=0;e<v;e++)s(h,e*4,t,e*4);g=t,_=u;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:f,height:p,data:g,header:d.string,gamma:d.gamma,exposure:d.exposure,type:_,colorSpace:o,minFilter:l,magFilter:l,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},O=(e=0,t=0,n=0)=>new x(e,t,n),k=O(0,1,0),A=2*Math.PI,j=(e,t=1,n=0)=>O(Math.sin(e)*t,n,Math.cos(e)*t),M=(e,t,n)=>e+(t-e)*n,N=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),P=e=>N(e)**2*(3-2*N(e));function F(e){return(t=0,n=1)=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,M(t,n,e/4294967296))}var I=e=>O((e>>16)/255,(e>>8&255)/255,(e&255)/255),L=function(e){return e[e.Stem=0]=`Stem`,e[e.Bark=1]=`Bark`,e[e.Leaf=2]=`Leaf`,e[e.Petal=3]=`Petal`,e[e.Pollen=4]=`Pollen`,e[e.Sepal=5]=`Sepal`,e[e.Drop=6]=`Drop`,e[e.Receptacle=7]=`Receptacle`,e[e.Pad=8]=`Pad`,e[e.Grass=9]=`Grass`,e[e.Stone=10]=`Stone`,e[e.Filament=11]=`Filament`,e[e.Fallen=12]=`Fallen`,e}({}),te={base:O(),axis:k,size:1,spin:0,openness:1,id:-1};function R({base:e,axis:t,size:n,spin:r}){let i=new p().setFromUnitVectors(k,t).multiply(new p().setFromAxisAngle(k,r));return new T().compose(e,i,O(n,n,n))}var ne=O(),z=(e,t)=>e.push(t.x,t.y,t.z),B=class{morph;points=[];bud=[];half=[];tint=[];uv=[];form=[];movement=[];indices=[];constructor(e=!1){this.morph=e}grid(e,t,n,r,i,a){let o=this.points.length/3;for(let s=0;s<=t;s++)for(let c=0;c<=e;c++){let l=c/e,u=s/t,d=a(l,u);if(z(this.points,d.p),this.morph&&(z(this.bud,d.bud??d.p),z(this.half,d.half??d.p)),z(this.tint,d.tint),this.uv.push(l,u),this.form.push(n,d.occlusion??1,r,i),z(this.movement,d.offset??ne),this.movement.push(d.phase??0),!s||!c)continue;let f=o+s*(e+1)+c,p=f-1,m=f-e-1,h=m-1;this.indices.push(h,p,m,m,p,f)}this.morph&&n===3&&e>=20&&this.sealLamina(o,e,t)}sealLamina(e,t,n){let r=(t+1)*(n+1),i=(n,r)=>e+r*(t+1)+n,a=O(),o=O(),s=O();for(let e=0;e<=n;e++)for(let r=0;r<=t;r++){let c=i(r,e),l=.00185+.003*(1-e/n);for(let u of[this.points,this.bud,this.half])a.fromArray(u,i(Math.min(t,r+1),e)*3),a.sub(s.fromArray(u,i(Math.max(0,r-1),e)*3)),o.fromArray(u,i(r,Math.min(n,e+1))*3),o.sub(s.fromArray(u,i(r,Math.max(0,e-1))*3)),s.fromArray(u,c*3),z(u,s.addScaledVector(a.cross(o).normalize(),l));for(let[e,t]of[[this.uv,2],[this.form,4],[this.tint,3],[this.movement,4]])for(let n=0;n<t;n++)e.push(e[c*t+n])}let c=this.indices.length;for(let e=c-6*n*t;e<c;e+=3)this.indices.push(this.indices[e]+r,this.indices[e+2]+r,this.indices[e+1]+r);let l=(e,t)=>this.indices.push(e,t,t+r,e,t+r,e+r);for(let e=0;e<t;e++)l(i(e,0),i(e+1,0)),l(i(e+1,n),i(e,n));for(let e=0;e<n;e++)l(i(0,e+1),i(0,e)),l(i(t,e),i(t,e+1))}tube(e,t,n,r=0,i=7,a=0,o=0,s){let c=e.map((t,n)=>e[Math.min(n+1,e.length-1)].clone().sub(e[Math.max(n-1,0)]).normalize()),l=Math.abs(c[0].z)>.9?k.clone():O(0,0,1),u=c.map(e=>(l=l.clone().projectOnPlane(e).normalize(),[l,e.clone().cross(l)]));this.grid(i,e.length-1,r,a,o,(r,i)=>{let a=Math.round((e.length-1)*i),o=typeof t==`number`?t:t(i),c=e[a].clone().addScaledVector(u[a][0],o*Math.cos(A*r)).addScaledVector(u[a][1],o*Math.sin(A*r));return{p:c,tint:n,...s?.(c,i)}})}oval(e,t,n,r,i=8,a=k,o=0,s=0,c){let l=new p().setFromUnitVectors(k,a);this.grid(i,Math.max(3,Math.floor(i*.66)),r,o,s,(r,i)=>{let a=(i-.5)*Math.PI,o=j(r*A,Math.cos(a),Math.sin(a)).multiply(t).applyQuaternion(l).add(e);return{p:o,tint:n,...c?.(o)}})}finish(){let e=new h,t=(e,t=3)=>new a(e,t);e.setIndex(this.indices);let n=(n,r)=>{e.setAttribute(`position`,t(n)),e.deleteAttribute(`normal`),e.computeVertexNormals(),r&&(e.setAttribute(r+`P`,e.getAttribute(`position`)),e.setAttribute(r+`N`,e.getAttribute(`normal`)))};return this.morph&&(n(this.bud,`bud`),n(this.half,`half`)),n(this.points,``),e.setAttribute(`tint`,t(this.tint)),e.setAttribute(`form`,t(this.form,4)),e.setAttribute(`movement`,t(this.movement,4)),e.setAttribute(`uv`,t(this.uv,2)),e}};function V(e,t){let n=e.geometry.getAttribute(`life`);t.forEach((t,r)=>{e.setMatrixAt(r,R(t)),n.setXY(r,t.id,t.openness)}),n.needsUpdate=!0,e.instanceMatrix.needsUpdate=!0,e.count=t.length}function re(e,t,n){let i=new r(e,t,n.length);return e.setAttribute(`life`,new b(new Float32Array(n.length*2),2)),V(i,n),i.frustumCulled=!1,i}function H(e,t,n,r){return Array.from({length:r+1},(i,a)=>function(e,t,n,r){return e.clone().multiplyScalar((1-r)**2).addScaledVector(t,2*r*(1-r)).addScaledVector(n,r*r)}(e,t,n,a/r))}var ie=Math.tan(36*Math.PI/360);function ae(e,t,n,r){let{species:i,view:a,section:o,info:s,photographing:c}=e,l=r<.93,u=t.flowers[e.selected]??t.flowers[0],d=R(u),f=a===`portrait`,p=a===`macro`,m=a===`structure`,h=i===`lotus`,g=Math.atan2(u.axis.x,u.axis.z),_=Math.asin(u.axis.y),v=0,y={point:O(0,n.center-(f?.075:0),0).applyMatrix4(d),yaw:f?0:g*(h&&!e.selected?.32:1)+.12,pitch:f?h?.37:.2:N(_*(h&&!e.selected?.5:.83),-1.38,1.38),height:(p?1.52:f?2.91:3.05)*u.size},b=(p?1.08:2.37)*u.size;if(a===`plant`||a===`leaf`||m&&o===`roots`)y=a===`plant`?t.whole:a===`leaf`?t.leaves[e.leaf]??t.leaves[0]:t.rootView,b=y.height*(a===`plant`?1.15:1.06);else if(m){let t=o===`spread`,r=o===`petal`,i=n.tips[e.petal-1]??n.tip;y.point=(r?i.clone().multiplyScalar(.81):O(0,t?.13:n.center,0)).applyMatrix4(d),y.height=(t?6.16:r?2.25:1.89)*u.size,y.pitch=N(_+(r?.17:t?-.65:.22),-1.38,1.38),y.yaw=g+(r?Math.atan2(i.x,i.z)*.54:.07),b=y.height*(t?.97:.92)}else v=-.15*u.size;let x=.5,S=.47;return f&&(x=l?.5:.611,S=l?.399:.446,l?y.height=Math.max(y.height,3.68*u.size):r<1.22&&(y.height*=1.11)),s&&(l?(S=.25,y.height=Math.max(7.8*u.size,y.height)):x=.317),m&&(S=l?.43:.45),c&&(x=.5,S=.47),{...y,point:y.point.clone(),height:Math.max(y.height,b/r),x,y:S,focus:v}}function oe(e,t,n){let r=Math.atan2(Math.sin(t.yaw-e.yaw),Math.cos(t.yaw-e.yaw));return{point:e.point.clone().lerp(t.point,n),height:M(e.height,t.height,n),pitch:M(e.pitch,t.pitch,n),yaw:e.yaw+r*n,x:M(e.x,t.x,n),y:M(e.y,t.y,n),focus:M(e.focus,t.focus,n)}}var se=class{camera=new s(36,1,.027,220);pose;move;touched=!1;drift=0;distance=0;aim(e,t,n=!1){this.touched=n,!this.pose||!t?(this.pose=e,this.move=void 0,this.drift=0):this.move={from:this.pose,to:e,start:performance.now()}}stop(){this.pose&&(this.pose.yaw+=this.drift),this.drift=0,this.move=void 0,this.touched=!0}orbit(e,t){this.stop(),this.pose.yaw-=e*.006,this.pose.pitch=N(this.pose.pitch+t*.006,-1.552,1.552)}pan(e,t,n){this.stop();let r=this.pose.height/n;this.pose.point.addScaledVector(O(1,0,0).applyQuaternion(this.camera.quaternion),-e*r).addScaledVector(O(0,1,0).applyQuaternion(this.camera.quaternion),t*r)}zoom(e){this.stop(),this.pose.height=N(this.pose.height*e,.48,110)}update(e,t,n,r,i){if(this.move){let{from:e,to:t,start:r}=this.move,i=(n-r)/890;this.pose=oe(e,t,P(i)),i>=1&&(this.move=void 0)}let{x:a,y:o,point:s,yaw:c,pitch:l,height:u}=this.pose;this.distance=u*.5/ie,this.drift=i&&!this.touched?.06*Math.sin(r*.156):0;let d=j(c+this.drift,Math.cos(l),Math.sin(l));this.camera.position.copy(s).addScaledVector(d,this.distance),this.camera.lookAt(s),this.camera.near=N(this.distance*.015,.012,1),this.camera.far=Math.max(220,this.distance*3.1),this.camera.setViewOffset(e,t,e*(.5-a),t*(.5-o),e,t),this.camera.updateMatrixWorld()}get animating(){return!!this.move}get idle(){return!this.touched}},{sin:U,cos:W,abs:ce,PI:G}=Math,K=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=e+n,l=a*a,u=Math.min(1,o*(1-.265*l**3-.079*l+.028*a*U(c))),d=P((u-.66)/.34),f=P(s*(1.27-.24*t)),p=U(u*G),m=.5*U(5*a+n)+.26*U(10*a+c)+.14*W(16*a+3*n)+.05*U(28*a+e)+.025*U(51*a+c),h=m*(.13+.87*d)*(1-t*.6),g=(1-t)**1.08,_=(.006+.984*g)*i,v=((.022+.08*g)*(1-u)+_*(.73*(1-(1-u)**2.34)+.24*d+.03*u+p*(.3*t**1.4-.035*g)))*(1+((.128+.24*t)*a+.042*U(a*3+n)-.059*l)*u+.078*h)+.069*u*p,y=(.54+t*.39-.087*t**4)*(1-(1-u)**(1.03+.32*g))-(.114*g**1.7+.089*g)*d**1.6+(-.054*a+.028*l+.081*h+.033*U(c))*u;return j(e+a*((.89+.51*t)*r*(.72+.28*U(o*2.1)))+(.38+.58*t)*u+.054*m*u,M((.28-.155*t)*(.24*(1-u)+U(G*u*.96)**.73),v,f),M(u*(.86-.1*t),y,f))},le=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=o*(1-(.043+t*.07)*a*a),l=P(s*(1.28-.25*t)),u=(1.602-t*.79+.048*W(n))*l,d=U(G*c)**.84,f=(.12-t*.06)*(1-c)+i*c*U(u)+d*(.32-.29*l)*(1-.32*t),p=c*i*W(u)+.16*l*U(G*c*.88),m=r*(.36-.104*t)*(.017+U(G*c**.86)**.67),h=(.095*a*a+.028*a+.007*U(8*a+n))*d;return j(e,f-h*W(u),p+h*U(u)).add(j(e+G*.5,m*a+.025*c*U(n)))},ue=({angle:e,phase:t,width:n,length:r},i,a,o)=>{let s=a*(1-.25*i**4-.084*i*i+.026*i*U(t)),c=P(o*1.18),l=.025*U(8*i+t)+.014*U(17*i+e),u=.18*U(G*s)+.22*s+.085*i*s+.16*i*i*s,d=M(.31*U(G*s),.07+r*(.89*s+.04*l),c),f=M(.91*s,u-.17*s**6+l*s**2,c),p=M(.23,.584,c)*n*U(G*s**1.19*.83)**.8;return j(e+.2*s,d,f).add(j(e+1.68,i*p))},de=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=o*(1-.31*a**4-.072*a**2-.115*Math.exp(-a*a*56)+.04*a*U(n)),l=P(s*(1.16-.16*t)),u=(1.48+.13*U(n)-.72*t)*l,d=U(G*c),f=.13*a*a+.05*a*U(e)+.044*U(a*5+n)*c**3,p=c*i*U(u)+.31*(1-l)*d-.75*f*c*W(u),m=c*i*W(u)+(f+.05)*c*U(u)+.04*d,h=r*(.535-.24*t)*(.035+U(G*c**1.34*.9)**.68),g=j(e,p,m).add(j(e+G*.5,a*h+c*.034*U(n)));if(l===1)return g;let _=o*(.992-.15*a**4-.035*a*a+.009*a*U(n)),v=(.29-.13*t)*(.15*(1-_)+U(G*_)**.72)*(1+.08*a);return j(e+.9*a*r+.37*_,v,(.83-.09*t)*_).lerp(g,1-(1-l)**2)};function et(e,t){return e===`rose`&&!t?{shape:K,rings:[5,6,6,5,5,4,3],center:.44,colors:[0xa3052d,0xff6782,0xffb8b4]}:e===`rose`?{shape:ue,rings:[5],center:.22,colors:[0xfab530,0xffae57,0xfb4264]}:e===`lotus`&&!t?{shape:le,rings:[5,6,5,3],center:.33,colors:[0xffe487,0xffeedf,0xf45f99]}:e===`lotus`?{shape:le,rings:[6,6,5,5,4],center:.33,colors:[0xf4ed82,0xfffcef,0xfffbe8]}:t?{shape:de,rings:[6,6,6,5,4],center:.27,colors:[0xb62254,0xf67da5,0xffc3d9]}:{shape:de,rings:[5],center:.18,colors:[0xd53764,0xffd7df,0xfff5f1]}}function tt(e,t,n){let r=t===`lotus`,i=I(t===`cherry`?0xb04751:6982968),a=r?4:5;for(let o=0;o<a;o++){let s=o*A/a,c=(e,n,i)=>{let a=e*2-1,o=t===`cherry`?.078+.29*U(G*n*.65):(r?.5:.4)*(.22*(1-n)+U(G*n)**.81),c=r?1.14:t===`cherry`?.47:.98,l=r?.62:t===`rose`?.64:.34,u=.02*U(n*9+s),d=.05+l*n+u,f=t===`cherry`?.99:.63*i+.36;return j(s+a*(.791-.781*(n*f)**(1.3+.48*U(s))+.042*U(n*26)),M(o,d,i),M(-.05+n*c,-.058-n*.12+.14*U(G*n)+u+n*n*.19*U(s),i))};e.grid(n?8:3,n?19:5,L.Sepal,o,-2,(e,t)=>({p:c(e,t,1),bud:c(e,t,0),half:c(e,t,.85),tint:i.clone().lerp(I(7225125),P((t-.72)*3)),offset:j(s,.42,-.54),occlusion:.52+.44*t}))}e.oval(O(0,-.11,0),O(.128,.15,.128),i,L.Receptacle,n?16:7,k,0,-2,()=>({offset:O(0,-.54,0)}))}function nt(e,t,n,r){let i=F(522),a=t===`lotus`,o=r===`close`,s=a?.35:n?.19:.27,c=a?s:s*.34,l=r===`far`?0:(o?1:.39)*(a?154:t===`rose`?85:33),u=O(0,.33,0),d=a?.19:n?.038:.042,f=()=>({offset:u}),p=I(0xffb21c),m=I(0xffefa6),h=I(a?0xffdf52:0xced45a);if(e.tube([O(),O(0,c*.74,0),O(0,c,0)],e=>d*(.49+.51*e),h,L.Receptacle,o?32:9,1,-3,f),e.oval(O(0,c,0),O(d,.036,d),h,L.Receptacle,o?32:8,k,1,-3,f),!a&&r!==`far`){let n=t===`cherry`?1:13;for(let t=0;t<n;t++){let r=.012*Math.sqrt(t),i=j(t*2.4,r*.66,c-.012),a=j(t*2.4+.14,r,s+.065+.02*W(t*1.44)),o=n===1?.013:.006,l=i.clone().lerp(a,.6).add(O(.012,0,.006));e.tube(H(i,l,a,6),o,I(0xe1ea94),L.Filament,6,t,-3,f),e.oval(a,O(o*1.89,o*1.16,o*1.68),I(0xcacc69),L.Pollen,9,k,t,-3,f)}}if(a&&r!==`far`)for(let t=0;t<19;t++){let n=Math.sqrt(t/19),r=j(t*2.4,.157*n,s+.033-n**2*.015);e.oval(r,O(.024,.009,.024),I(0xc78f14),L.Receptacle,8,k,t,-3,f),e.oval(r.clone().addScaledVector(k,.005),O(.014,.009,.014),I(0x99a538),L.Pollen,7,k,t,-3,f)}for(let t=0;t<l;t++){let r=t*2.39996+i(-.04,.04),c=i(),l=j(r,d*.66,.03),u=d+(n?.048:.21)*(.21+.8*c),f=j(r+i(-.1,.1),u,s+i(.009,n?.081:.16)-.11*c),h=j(r,u*.75,f.y*.84),g=j(r,.21,.22),_=i(.004,.009)*(o?1:1.55),v=e=>({bud:O(e.x*.38,e.y,e.z*.38),half:O(e.x*.62,e.y,e.z*.62),offset:g});e.tube(H(l,h,f,o?5:2),_,m,L.Filament,o?5:3,c,-1,v);let y=p.clone().lerp(m,i(0,.61));if(e.oval(f,O(.013,a?.038:.025,.014),y,L.Pollen,o?7:4,f.clone().sub(h).normalize(),c,-1,v),o)for(let t=0;t<3;t++){let n=f.clone().add(j(i(0,A),.011,i(-.014,.014)));e.oval(n,O(.005,.004,.005),p,L.Pollen,4,k,t,-1,v)}}}function q(e,t,n){let{shape:r,rings:i,center:a,colors:o}=et(e,t),[s,c,l]=o.map(I),u=i.reduce((e,t)=>e+t,0),d=n===`close`,f=n===`far`,p=e===`lotus`,m=new B(!0),h=F(88+t),g=F(527+t),_=e===`cherry`&&f,v=_?4:d?40:f?5:14,y=_?2:d?30:f?4:12,b=0,x=[];i.forEach((e,t)=>{for(let n=0;n<e;n++,b++){let a=u===5?0:(t+.78*n/e)/(i.length-.3),o=n/e*A+2.41*t-.95+h(-.09,.09),S={angle:o,layer:a,phase:h(0,A),width:h(.96,1.055),length:h(.955,1.065)*(r===K?1:1-.21*a)},C=b+1,w=h(),T=j(o,1.07-.43*a,.34-a*.53),ee=a*.32+w*.045,E=c.clone().lerp(l,h(0,.17));if(_&&t!==0&&t!==i.length-1||f&&t>0&&t%2&&t<i.length-1)continue;let D=(e,t,n)=>{let i=e*2-1;return r(S,i,t,n)};if(m.grid(v,y,L.Petal,w,C,(e,t)=>{let n=e*2-1,i=s.clone().lerp(E,P(t*(p?3.25:1.7))).lerp(l,P((t+.18*ce(n)-(p?.62:.42))*1.42)*(1-a*.48));r===K&&i.lerp(s,a*a*.28);let o=(.21+.79*P(t*1.15))*(1-a*(r===K?.32:.05));return{p:D(e,t,1),half:D(e,t,.5),bud:D(e,t,0),tint:i,offset:T,occlusion:o,phase:ee}}),x.push(D(.5,.71,1)),d&&b<16)for(let e=0;e<(b%3==0?10:4);e++){let e=g(.135,.865),t=g(.52,.962),n=D(e,t,1),r=.003+(p?.036:.028)*g()**4.5,i=D(e,t,0),a=D(e,t,.5);m.oval(n,O(r,r,r),E.clone().lerp(l,t*.54),L.Drop,r>.012?14:7,k,w,C,e=>({bud:e.clone().sub(n).add(i),half:e.clone().sub(n).add(a),offset:T,phase:ee}))}}}),_?(m.oval(O(0,-.052,0),O(.18,.19,.18),I(0xb6515a),L.Sepal,4),m.oval(O(0,.16,0),O(.117,.16,.117),I(0xfabd56),L.Pollen,4)):(tt(m,e,d),nt(m,e,!p&&u>8,n));let S=x[0];return{shape:m.finish(),petals:u,center:a,tip:S,tips:x,labels:[{name:`花瓣`,point:S.clone().add(j(-.95,1.07,.34))},{name:`雄蕊`,point:O(p?.46:.287,u>8&&!p?.432:.57,.08)},{name:p?`花托`:`雌蕊`,point:O(0,p?.71:u>8?.59:.675,0)},{name:`花萼`,point:O(-.04,-.68,.16)}]}}function rt(e,t){let n=e===`lotus`,r=e===`cherry`,i=r?3.52:1,a=F(1610),o=t.whole.point.clone().setY(t.ground);function s(e,t,n,r){return Array.from({length:e},(e,s)=>({base:o.clone().add(j(a(0,A),i*a(t,n),-i*.018)),axis:k,size:r*i*a(.49,1.61),spin:a(0,A),openness:1,id:-s-1}))}let c=new B;for(let e=0;e<14;e++){let e=a(0,A),t=a(.31,.97),n=a(.14,.45),r=j(e,a(.033,.21)),i=I(2442267).lerp(I(0xa6ae44),a());c.grid(1,3,L.Grass,e,0,(a,o)=>({p:r.clone().add(j(e,o*o*n,t*o)).add(j(e+Math.PI/2,(a-.5)*.053*(1.02-o))),tint:i,occlusion:.2+.8*o}))}let l=new B;for(let e=0;e<4;e++){let t=a(.21,.48),n=j(a(0,A),a(.09,.83),.05),r=I(3423279).lerp(I(7760212),a());l.oval(n,O(t,.56*t,t*.78),r,L.Stone,12,k,e)}let u=[{geo:c.finish(),items:s(n?108:1250,n?7.6:.17,15,n?1.75:.41)},{geo:l.finish(),items:s(n?17:24,n?8.21:2.6,16,n?1.24:.62)}];if(r){let e=new B;e.grid(5,5,L.Fallen,0,0,(e,t)=>({p:O((e-.5)*Math.sin(t*Math.PI)**.51*.57,.18*t*t,t-.5),tint:I(0xffcadd)}));let n=s(160,.25,5.6,.084);n.forEach(e=>{e.base.y=a(-25,7)}),u.push({geo:e.finish(),items:n});let r=s(1050,.46,4.4,.077);r.forEach(e=>{e.base.y=t.ground+.028});let i=e.finish(),o=i.getAttribute(`form`);for(let e=0;e<o.count;e++)o.setX(e,L.Petal);u.push({geo:i,items:r})}return u}var{sin:J,cos:Y,PI:X}=Math,Z=(e,t,n=.12,r=0)=>({point:e,height:t,pitch:n,yaw:r}),Q=(e,t,n=1,r=1,i=0)=>({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:0});function $(e,t,n,r,i,a,o,s=!1){let c=-1-t.length,l=r.length(),u=r.clone().normalize(),d=O(.14*J(a),.89,.48+.4*Y(a)).cross(u).normalize(),f=u.clone().cross(d),p=I(s?9009202:2511406).lerp(I(s?0xbbee68:6723383),.41+.34*J(a*55)),m=(e,t)=>{let s=o&&Math.abs(e)>.95?t*19%1*.11:0,c=i*(.005+J(X*t**.82)**.85)*(1-s),u=.042*J(12*t+a)+.014*J(t*46),p=c*(.16*Math.abs(e)-e*e*.21+e*u+e*(t-.5)*.53);return n.clone().addScaledVector(r,t).addScaledVector(d,c*e).addScaledVector(f,l*(.111*J(t*X)-.13*t*t)+p)};if(e.grid(o?10:4,o?58:9,L.Leaf,a,c,(e,t)=>({p:m(e*2-1,t),tint:p,occlusion:.68+.32*t})),o){let t=Array.from({length:15},(e,t)=>m(0,t/14));e.tube(t,e=>(.013-e*.012)*l,I(9349709),L.Stem,5,a,c);for(let t=0;t<5;t++){let n=.18+t*.145,r=(t%2?1:-1)*(.3+.13*Y(a*32+t)),i=l*(.003+.015*J(t+a)**6);e.oval(m(r,n),O(i,i,i),p,L.Drop,12,k,a,c)}}t.push(Z(m(0,.52),l*1.41,s?.93:.84,u.x*.56))}function it(e,t,n=!1){let r=new B,i=F(1094),a=I(n?0xddbc86:8804921);function o(e,t,n,s,c){let l=e.clone().add(j(t,n,-i(.31,.89)*n)),u=H(e,e.clone().lerp(l,.55).add(j(t+1.2,i(-.33,.25)*n,-.12*n)),l,7);for(let e=1;e<u.length-1;e++)u[e].y+=i(-.04,.04)*n;if(r.tube(u,e=>s*(1-.89*e),a,L.Bark,6,t),c>0)for(let e=0;e<3;e++)o(u[3+2*e],t+i(-1.1,1.1),n*i(.46,.68),s*.44,c-1)}if(n)for(let n=-2;n<2;n++){let i=e.clone().add(O(n*t,0,0)),s=i.clone().add(O(t,0,0));r.tube(H(i,i.clone().lerp(s,.5).add(O(0,-.16,0)),s,16),e=>t*(.074+.116*J(X*e)**.54),a,L.Stem,15);for(let e=0;e<7;e++)o(i,e*2.41,t*.43,t*.015,1)}else for(let n=0;n<9;n++)o(e,n*2.41,t*i(.51,.97),t*.086,3);return r.finish()}function at(){let e=new B,t=F(397),n=[],r=[Q(O(),O(-.29,.69,.73)),Q(O(1.29,-.39,-.71),O(.38,1,.01),.73,.17,2),Q(O(-2.34,-.92,-3.2),O(-.37,.85,.53),.79,.75),Q(O(2.2,-1.38,-2.25),O(.3,.67,.4),.86,.92,1.4),Q(O(-.45,-1.66,-2.33),O(-.3,1,-.5),.94,.39,1.9)],i=O(.75,-7.82,-1.82);for(let e=0;e<16;e++){let n=e*2.4,a=i.clone().add(j(n,t(2.1,4.5),t(2.86,5.75)));a.z>-.4&&(a.y-=.7),r.push(Q(a,j(n,.82,1),t(.53,.88),t(.08,1),n))}let a=I(6586419);function o(r,i,o,s){let c=r.clone().addScaledVector(i,o*.65),l=i.clone().cross(k).normalize(),u=t(0,16);e.tube([r,c],e=>(.016-.008*e)*o,a,L.Stem,6),$(e,n,c,i.clone().multiplyScalar(o*.87),o*.254,u,s);for(let t of[-1,1]){let a=r.clone().lerp(c,.48+t*.04);$(e,n,a,i.clone().multiplyScalar(o*.47).addScaledVector(l,o*.52*t),o*.184,u+t*.84,s)}}return r.forEach(({base:n,axis:r},s)=>{let c=n.clone().add(O(t(-.37,.4),-t(1.3,2),-t(.3,1.07)));s===0&&c.set(.38,-2.3,-.29);let l=n.clone().addScaledVector(r,-.109),u=H(i,c,l,18);u[17]=l.clone().addScaledVector(r,-.14),e.tube(u,e=>.038+(.046+.008*J(s))*(1-e),a,L.Stem,10,s),s===0&&(o(u[16],O(-.97,.152,-.198),1.27,!0),o(u[15],O(.94,.296,.012),1.18,!0),o(u[14],O(-.52,.04,.84),1.43,!0));for(let n=0;n<6;n++){let r=2.41*n+s,i=u[5+2*n-(s===0?3:0)];o(i,j(r,.92,t(.08,.6)),t(.58,1.04),s<2&&n>=4);let a=i.clone().add(j(r+2.8,.103,-.052));e.tube([i,i.clone().lerp(a,.6).add(O(0,.032,0)),a],e=>.043*(1.01-e),I(0x9c5835),L.Stem,6)}}),{stems:e.finish(),roots:it(i,2.37),flowers:r,leaves:n,ground:i.y,whole:Z(O(.5,-3.56,-1.73),11.6),rootView:Z(i.clone().add(O(0,-1.05,0)),7.9)}}function ot(){let e=new B,t=F(44),n=[],r=[Q(O(),O(-.14,.98,.13)),Q(O(1.66,-.44,-1.6),O(.17,1,.1),.75,.13,1.1),Q(O(-2.81,-.36,-2.64),O(-.24,1,-.1),.86,.83,2.3),Q(O(3.41,-.69,-3.66),O(.1,1,-.26),.82,.64,2),Q(O(.7,-1.21,-4.09),O(-.05,1,-.2),.85,.98,.5)],i=-3.82,a=O(0,-4.66,-.7);function o(n,r){let i=O(N(Math.round(n.x/1.38),-2,2)*1.38,a.y,a.z),o=n.clone().add(O(t(-.46,.34),-(n.y-a.y)*.79,t(-.2,.21)));e.tube(H(i,o,n,15),r,I(7771463),L.Stem,10)}r.forEach(e=>o(e.base,.036));let s=O(-1.63,-.71,.08);o(s,.033);let c=I(9742397);e.tube([s,s.clone().add(O(0,.38,0))],e=>.04+e**.62*.27,c,L.Receptacle,24),e.oval(s.clone().add(O(0,.38,0)),O(.311,.029,.311),c,L.Receptacle,26);for(let t=0;t<20;t++){let n=s.clone().add(j(t*2.4,Math.sqrt(t)*.057,.404));e.oval(n,O(.041,.019,.041),I(4808227),L.Pollen,8)}for(let r=0;r<18;r++){let a=2.4*r,s=t(1.21,1.92),c=j(a,t(2.3,5.1),r%3==0?-3.774:t(-3.31,-1.51));c.z-=1.34,r===0&&c.set(-1.55,-1.55,.22),r===1&&c.set(1.56,-1.44,.4),r===2&&c.set(-.46,-1.26,-2.69),o(c,.033);let l=c.y<-3.71?0:t(-.43,.51),u=I(1791298).lerp(I(9353800),t(0,.85));function d(e,t){let n=e*A,o=.65*J(4*n+a)+.32*Y(7*n+r)+.13*J(13*n),u=s*t*(1+.043*o+.006*J(19*n)),d=.09*o*t**3+.007*Y(n*22)*t;return j(n,u,Math.max(i-c.y,(.19*t**.54+d+l*t*J(n))*s)).add(c)}if(e.grid(r<3?136:82,r<3?15:7,L.Pad,r,-1-r,(e,t)=>({p:d(e,t),tint:u,occlusion:.55+.45*t})),r<5)for(let n=0;n<15;n++){let n=d(t(),t(.11,.92)),i=t(.01,.061);e.oval(n,O(i,i,i),u,L.Drop,15,k,r,-1-r)}n.push(Z(c,s*2.74,1.08,.54))}return{stems:e.finish(),flowers:r,leaves:n,ground:i,roots:it(a,1.38,!0),whole:Z(O(0,-1.65,-1.26),10.8,.33),rootView:Z(a,7.32,.22)}}function st(){let e=F(725),t=new B,n=[],r=O(4.1,-30,-16.2),i=O(2.1,-17.4,-15.5),a=I(5715753),o=I(9196091),s=I(0xa35b47),c=[],l=H(r,O(5.87,-21.5,-17.7),i,16);t.tube(l,e=>1.28-.69*e+.28*Math.exp(-e*11)+.084*Y(11*e),a,L.Bark,26);for(let e=0;e<7;e++){let n=e*2.39,i=r.clone().add(j(n,2.9+.52*J(n),-.19)),o=r.clone().add(j(n+.12,.91,.35));t.tube(H(l[3],o,i,7),e=>.7-.49*e,a,L.Bark,8,e)}function u(e,n){c.push(n);let r=n.base,i=r.clone().addScaledVector(n.axis,-.52*n.size),a=c.length<8;t.tube(H(e,i,r,a?6:2),n.size*.029,s,L.Stem,a?8:4)}let d=O(.38,.43,-1.06),f=H(i,O(8.8,-3.2,-8.42),d,28);t.tube(f,e=>M(.76,.091,e),a,L.Bark,14),u(d,Q(O(),O(-.08,.45,1))),u(d,Q(O(-1.17,.58,-.73),O(-.68,.38,.62),.76,.93,1)),u(d,Q(O(.97,.89,-.82),O(.31,.87,.32),.68,.62,2)),u(d,Q(O(.11,1.25,-1.41),O(-.21,1,.12),.71,.18)),u(f[26],Q(O(1.21,-.52,-.31),O(.28,-.58,.84),.8,1,.28)),u(f[26],Q(O(1.75,-.02,-.79),O(.66,.31,.41),.68,.29)),$(t,n,f[26],O(1.77,-.33,.32),.49,.48,!0,!0);let p=[],m=c.map(({base:e,axis:t,size:n})=>({center:e.clone().addScaledVector(t,.28*n),size:n}));function h(t,n,r){let i=e(2.1,4.2);for(let a=0;a<i;a++){let i=r+a*2.39,o=j(i,1,e(-.94,.74)).normalize(),s=t.clone().addScaledVector(o,n*e(.86,1.24)),c=Q(s,o,n*e(.68,1.1),e()<.16?.24:e(.72,1),i),l=s.clone().addScaledVector(o,.28*c.size);m.some(e=>e.center.distanceToSquared(l)<(.59*(e.size+c.size))**2)||(m.push({center:l,size:c.size}),u(t,c))}e()<.28&&p.push({at:t,size:n,angle:r})}function g(n,r){for(let i=0;i<7;i++){let s=n[Math.floor((n.length-1)*(.26+.12*i))],c=r+2.4*i,l=s.clone().add(j(c,e(2.6,5.8),e(-.62,5.92))),u=H(s,s.clone().lerp(l,.48).add(j(c+1.21,.83,.44)),l,7);t.tube(u,e=>M(.22,.043,e),o,L.Bark,7);for(let n=0;n<5;n++){let r=u[2+n],i=r.clone().add(j(c+n*2.32,e(.98,2.8),e(-1,2.02)));t.tube([r,i],e=>.07-e*.041,a,L.Bark,5),h(i,e(.32,.63),c+n),e()<.86&&h(r.clone().lerp(i,e(.32,.62)),e(.26,.57),c+n+.94)}h(l,.51,c)}}for(let n=0;n<12;n++){let r=2.4*n+.57,o=l[Math.min(16,8+Math.round(n*.81))],s=17-n*1.13+e(-1.38,1.38),c=i.clone().add(j(r,s,e(3.5,7)+n*1.12));c.z=Math.min(c.z,-6.22);let u=H(o,o.clone().add(j(r+.26,s*.38,e(4.1,9.34))),c,15);for(let e=1;e<15;e++)u[e].add(j(r+1.45,.43*J(e*.69+n),.28*Y(e*.9+n)));t.tube(u,e=>M(.57,.082,e),a,L.Bark,12,r),g(u,r)}g(f.slice(0,22),.75);let _=O();for(let{at:e,size:r,angle:i}of p){let a=m.filter(t=>t.center.distanceToSquared(e)<(2.6*r+t.size)**2),o,s=.46;for(let t=0;t<10;t++){let n=j(i+1.2+t*2.4,r*1.92,r*(.48+.85*J(t*1.7))),c=n.lengthSq(),l=1/0;for(let t of a){_.copy(t.center).sub(e);let i=N(_.dot(n)/c),a=r*(.05+.54*J(i*X)+.23*i*i);if((l=Math.min(l,(_.addScaledVector(n,-i).length()-a)/t.size))<=s)break}if(l>s&&(o=n,s=l),s>.85)break}o&&$(t,n,e,o,r*.53,i,!1,!0)}return{stems:t.finish(),flowers:c,leaves:n,ground:r.y,roots:it(r,7.23),whole:Z(O(2.6,-11.2,-14.2),49.4,.036),rootView:Z(r.clone().add(O(0,-2.6,0)),21)}}function ct(e){let t=e===`rose`?at():e===`lotus`?ot():st();return t.flowers.forEach((e,t)=>{e.id=t}),t}var lt=`uniform sampler2D radiance;
uniform vec3 sunlight, sunDir, ambient;
uniform float exposure, studio, speciesId, hasSky;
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
  uv.x += speciesId == 0. ? .23 : speciesId == 1. ? .53 : .42;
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
`,ut=`attribute vec3 tint;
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
`,dt=`varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;
uniform float haze;
uniform bool picking, reflecting;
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
    if (kind == 8.) {
      float line = abs(fract(uv.x * 22. + .5) - .5);
      vein = exp(-line * (12. + 56. * uv.y)) + .22 * exp(-line * 6.);
    }
    float cells = noise(uv * vec2(38., 27.) + seed) - .5;
    albedo = mix(albedo, vec3(.62,.78,.30), .68 * vein);
    albedo *= 1. + cells * .17 + grain * .14;
    spec = .124;
    power = 66.;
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
`,en=`varying vec2 tex;
void main() {
  tex = uv;
  gl_Position = vec4(position.xy, 1., 1.);
}
`,tn=`uniform sampler2D image, depths;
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
`,nn={rose:`garden`,lotus:`pond`,cherry:`meadow`},rn={morning:[[.61,.79,.19],[1.69,1.38,1.09],[.31,.337,.39]],day:[[-.38,.93,.46],[1.37,1.26,1.14],[.43,.49,.57]],dusk:[[.82,.35,-.45],[1.55,.639,.25],[.35,.254,.271]],night:[[-.73,.67,-.2],[.151,.205,.359],[.057,.09,.169]],studio:[[-.54,.76,.7],[.97,.95,.91],[.59,.62,.62]]};function an(){return{mirror:{value:null},reflecting:{value:!1},waterReflection:{value:!1},radiance:{value:null},hasSky:{value:0},speciesId:{value:0},sunlight:{value:O()},ambient:{value:O()},sunDir:{value:O()},studio:{value:0},exposure:{value:1},haze:{value:.012},scenery:{value:1},ground:{value:0},origin:{value:O()},pond:{value:!1},clockTime:{value:0},breeze:{value:1},progress:{value:1},otherProgress:{value:1},isolate:{value:0},inspection:{value:0},picking:{value:!1},chosenPetal:{value:1},chosen:{value:0},spread:{value:0},peelCount:{value:0},depthAmount:{value:1},rayMatrix:{value:new T},mainVP:{value:new T},shadowVP:{value:new T},shadowUnit:{value:0},shadowRange:{value:0},shadowDepth:{value:null}}}function on(e){return new v(e,e,{depthTexture:new g(e,e)})}var sn=class{canvas;renderer;lens=new se;scene=new C;composite=new C;lightCamera=new S(-1,1,1,-1,.1,30);screen=new f(2,2);sceneBuffer=on(2);field=new v(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:d});pickBuffer=new v(1,1);lightBuffer=on(512);pondBuffer=new v(1,1);reflected=new s;planeTransform=new T;params=an();optics={image:{value:this.sceneBuffer.texture},depths:{value:this.sceneBuffer.depthTexture},aperture:{value:0},distanceToFocus:{value:5},vignette:{value:.51},nearClip:{value:.02},farClip:{value:220},pixel:{value:new _}};backdrop=new i(this.screen,new c({uniforms:this.params,vertexShader:en,fragmentShader:lt+`varying vec2 tex;
uniform mat4 rayMatrix, mainVP;
uniform float ground, depthAmount, clockTime, scenery;
uniform bool pond, waterReflection;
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
    float extent = speciesId == 2. ? 64. : 19.;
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
`}));prefilter=new c({uniforms:this.optics,vertexShader:en,fragmentShader:tn+`// Pack the out-of-focus energy and its support together, so downsampling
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
`,depthTest:!1,depthWrite:!1});pass=new i(this.screen,new c({uniforms:{...this.optics,field:{value:this.field.texture}},vertexShader:en,fragmentShader:tn+`uniform sampler2D field;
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
`,defines:{TAPS:20},depthTest:!1,depthWrite:!1}));materials=[];batches=[];hero;stems;roots;others=[];habitat=[];currentSky;disposed=!1;selected=-1;plant;flower;state;ready=Promise.resolve();clock=0;width=1;height=1;low=!1;adaptiveLow=!1;constructor(t){this.canvas=t,this.renderer=new e({canvas:t,antialias:!1,alpha:!1,powerPreference:`high-performance`}),this.backdrop.frustumCulled=!1,this.backdrop.renderOrder=-4,this.pass.frustumCulled=!1,this.scene.add(this.backdrop),this.composite.add(this.pass)}async lightMap(e){this.currentSky=e;let n=this.params;n.hasSky.value=0;try{let r=await new D().loadAsync(t(`light/${e}.hdr`));if(this.disposed||this.currentSky!==e){r.dispose();return}r.generateMipmaps=!0,r.minFilter=d,r.wrapS=ee,n.radiance.value?.dispose(),n.radiance.value=r,n.hasSky.value=1}catch(e){console.warn(`环境光贴图加载失败，已启用渐变天空。`,e)}}add(e,t=[te],n=!1,r=!1){let i={};n&&(i.COROLLA=1),r&&(i.SECONDARY=1);let a={defines:i,uniforms:this.params,side:2,vertexShader:ut},o=new c({...a,fragmentShader:lt+dt}),s=new c({...a,colorWrite:!1,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`}),l=re(e,o,t);return this.materials.push(o,s),this.batches.push({object:l,shader:o,shadow:s}),this.scene.add(l),l}clearModel(){for(let{object:e}of this.batches)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.materials.forEach(e=>e.dispose()),this.batches=[],this.materials=[],this.others=[],this.selected=-1}populate(){this.clearModel();let{species:e,variety:t}=this.state;this.plant=ct(e);let{flowers:n,stems:r,roots:i}=this.plant;this.stems=this.add(r),this.roots=this.add(i),this.habitat=rt(e,this.plant).map(e=>this.add(e.geo,e.items)),this.flower=q(e,t,`close`),this.hero=this.add(this.flower.shape,[n[0]],!0);let a=e===`cherry`?15:5,o=n.slice(0,a);this.others.push(this.add(q(e,t,`near`).shape,o,!0,!0)),n.length>a&&this.others.push(this.add(q(e,t,`far`).shape,n.slice(a),!0,!0)),this.currentSky!==nn[e]&&(this.ready=this.lightMap(nn[e]))}setState(e,t=!0){let n=this.state;this.state=e;let r=!n||n.species!==e.species||n.variety!==e.variety;if(r?(this.populate(),this.params.otherProgress.value=1):e.single&&!n.single&&(this.params.otherProgress.value=n.bloom),e.photographing&&!n?.photographing&&this.lens.stop(),this.selected!==e.selected){this.selected=e.selected;let t=this.plant.flowers[e.selected];V(this.hero,[t]);let[n,r]=this.others;if(r){let e=this.plant.flowers.map(e=>({item:e,distance:e.base.distanceToSquared(t.base)})).sort((e,t)=>e.distance-t.distance).map(e=>e.item);V(n,e.slice(0,n.count)),V(r,e.slice(n.count))}}(r||n.view!==e.view||n.selected!==e.selected||n.leaf!==e.leaf||n.petal!==e.petal||n.section!==e.section||n.info!==e.info)&&this.reframe(t&&!r),n&&n.quality===e.quality||this.resize(this.width,this.height)}reframe(e=!0){this.lens.aim(ae(this.state,this.plant,this.flower,this.width/this.height),e)}resize(e,t,n=!1){let{quality:r}=this.state;this.width=Math.max(e,1),this.height=Math.max(t,1);let i=Math.min(e,t)<560;this.low=!n&&(r===`low`||r===`auto`&&(this.adaptiveLow||i&&navigator.hardwareConcurrency<=4));let a=n||r===`high`,o=this.low?62e4:a?45e5:205e4,s=n?1:Math.min(Math.max(1,devicePixelRatio),this.low?1:a||i?2:1.5,Math.sqrt(o/(e*t))),c=Math.max(1,Math.round(this.width*s)),l=Math.max(1,Math.round(this.height*s));this.renderer.setSize(c,l,!1);let u=Math.min(this.renderer.capabilities.maxSamples,c*l>45e5?2:4),d=Math.min(u,this.low?0:a?4:2);d!==this.sceneBuffer.samples&&(this.sceneBuffer.dispose(),this.sceneBuffer.samples=d),this.sceneBuffer.setSize(c,l),this.field.setSize(Math.ceil(c/2),Math.ceil(l/2));let f=this.low?640:a?2048:1280;this.lightBuffer.setSize(f,f),this.params.shadowUnit.value=1/f,this.params.shadowDepth.value=this.lightBuffer.depthTexture,this.optics.pixel.value.set(1/c,1/l);let p=this.low?10:a?36:21;p!==this.pass.material.defines.TAPS&&(this.pass.material.defines.TAPS=p,this.pass.material.needsUpdate=!0)}adjust(){let{species:e,view:t,section:r,light:i,intensity:a,azimuth:o,focus:s,depth:c}=this.state,l=this.params,u=this.lens.camera,d=t===`structure`,f=d&&r===`roots`;this.hero.visible=!f,this.stems.visible=!d||f,this.roots.visible=f,this.others.forEach(e=>{e.visible=!d}),this.habitat.forEach((e,t)=>{e.visible=!d&&i!==`studio`&&(t===2||this.lens.pose.height>4.3||this.lens.pose.pitch>.76)});let[p,m,h]=rn[i];l.sunDir.value.fromArray(p).normalize().applyAxisAngle(k,o*Math.PI/180),l.sunlight.value.fromArray(m),l.ambient.value.fromArray(h),l.exposure.value=a,l.speciesId.value=n.indexOf(e),l.pond.value=e===`lotus`,l.studio.value=+(i===`studio`||d),l.clockTime.value=this.clock,l.breeze.value=+(this.state.wind&&!d),l.haze.value=t===`plant`||d?.002:.014,l.ground.value=this.plant.ground,l.origin.value.copy(this.plant.whole.point),l.progress.value=this.state.bloom,l.isolate.value=+this.state.single,l.chosen.value=this.selected,l.chosenPetal.value=this.state.petal,l.inspection.value=d?{spread:1,petal:2,heart:3,roots:0}[r]:0,l.peelCount.value=this.flower.petals===5?5:this.flower.petals-(e===`rose`?0:2),l.spread.value=+(d&&r===`spread`),l.rayMatrix.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse),l.mainVP.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let g=this.lens;l.depthAmount.value=c,l.scenery.value=Math.min(1,4/this.lens.pose.height),this.optics.nearClip.value=u.near,this.optics.farClip.value=u.far,this.optics.aperture.value=d?0:c*this.sceneBuffer.height*(t===`plant`?.017:.043),this.optics.distanceToFocus.value=Math.max(.1,g.distance+g.pose.focus+g.distance*s);let _=this.lightCamera,v=Math.max(1.62,g.pose.height*.94);_.position.copy(g.pose.point).addScaledVector(l.sunDir.value,v*2.5),_.lookAt(g.pose.point),_.left=_.bottom=-v,_.top=_.right=v,_.far=v*5,_.updateProjectionMatrix(),_.updateMatrixWorld(),l.shadowRange.value=_.far-_.near,l.shadowVP.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)}drawPond(){let{renderer:e,pondBuffer:t,params:n,state:r}=this,i=this.lens.camera;if(n.waterReflection.value=r.species===`lotus`&&!this.low&&!n.studio.value&&i.position.y>this.plant.ground,!n.waterReflection.value)return;let a=r.quality===`high`?.65:.46;t.setSize(Math.max(1,Math.round(this.sceneBuffer.width*a)),Math.max(1,Math.round(this.sceneBuffer.height*a)));let o=this.planeTransform.makeScale(1,-1,1).setPosition(0,2*this.plant.ground,0),s=this.reflected;s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1,s.matrixWorld.multiplyMatrices(o,i.matrixWorld),s.matrixWorldInverse.multiplyMatrices(i.matrixWorldInverse,o),s.projectionMatrix.copy(i.projectionMatrix),n.reflecting.value=!0,e.setRenderTarget(t),e.setClearAlpha(0),e.render(this.scene,s),e.setClearAlpha(1),n.reflecting.value=!1,n.mirror.value=t.texture}prepare(e){let{roam:t,view:n,photographing:r}=this.state;this.lens.update(this.width,this.height,e,this.clock,t&&n!==`structure`&&!r),this.adjust()}render(e,t=0){this.state.paused||(this.clock+=t),this.prepare(e);let{renderer:n,scene:r}=this;this.backdrop.visible=!1;for(let e of this.batches)e.object.material=e.shadow;n.setRenderTarget(this.lightBuffer),n.render(r,this.lightCamera);for(let e of this.batches)e.object.material=e.shader;this.drawPond(),this.backdrop.visible=!0,n.setRenderTarget(this.sceneBuffer),n.render(r,this.lens.camera),this.optics.aperture.value>0&&(n.setRenderTarget(this.field),this.composite.overrideMaterial=this.prefilter,n.render(this.composite,this.lens.camera),this.composite.overrideMaterial=null),n.setRenderTarget(null),n.render(this.composite,this.lens.camera)}pick(e,t){this.prepare(performance.now());let n=this.lens.camera.clone(),{offsetX:r=0,offsetY:i=0}=n.view??{},a=this.state.view===`plant`?this.width<620?9:6:2,o=a*2+1;this.pickBuffer.setSize(o,o),n.setViewOffset(this.width,this.height,e+r-a,t+i-a,o,o);let s=new Uint8Array(4*o*o);this.params.picking.value=!0,this.backdrop.visible=!1;try{this.renderer.setRenderTarget(this.pickBuffer),this.renderer.render(this.scene,n),this.renderer.readRenderTargetPixels(this.pickBuffer,0,0,o,o,s)}finally{this.params.picking.value=!1,this.backdrop.visible=!0,this.renderer.setRenderTarget(null)}let c=0,l=0,u=1/0;for(let e=0;e<o*o;e++){let t=s[4*e]+256*s[4*e+1];if(t===0)continue;let n=(e%o-a)**2+(Math.floor(e/o)-a)**2;n<=a**2&&n<u&&(c=t,u=n,l=s[4*e+2])}return c>=32768&&c-32768<this.plant.leaves.length?{leaf:c-32768}:c&&c<=this.plant.flowers.length?{flower:c-1,petal:l}:{}}labelPoints(){let e=R(this.plant.flowers[this.selected]);return this.flower.labels.map(({name:t,point:n})=>{let r=n.clone().applyMatrix4(e).project(this.lens.camera);return{name:t,x:(r.x+1)*this.width*.5,y:(1-r.y)*this.height*.5}})}dispose(){this.disposed=!0,this.clearModel(),this.params.radiance.value?.dispose(),this.screen.dispose(),this.backdrop.material.dispose(),this.pass.material.dispose(),this.prefilter.dispose(),this.field.dispose(),this.pondBuffer.dispose(),this.lightBuffer.dispose(),this.sceneBuffer.dispose(),this.pickBuffer.dispose(),this.renderer.dispose()}},cn=([e,t])=>Math.hypot(e.x-t.x,e.y-t.y),ln=([e,t])=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),un=class{canvas;eventsOut;garden;contacts=new Map;events=new AbortController;observer;start;drag=!1;lastTime=0;animation=0;dirty=!0;visible=!0;budget=new E;waited=!1;reported=!1;reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches;gone=!1;loading=!1;sync;restore;constructor(e,t,n){this.canvas=e,this.eventsOut=n,this.garden=new sn(e),this.syncState(t),this.size();let r={signal:this.events.signal};e.addEventListener(`pointerdown`,this.down,r),e.addEventListener(`pointermove`,this.move,r),e.addEventListener(`pointerup`,this.up,r),e.addEventListener(`pointercancel`,this.cancel,r),e.addEventListener(`contextmenu`,e=>e.preventDefault(),r),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(Math.max(-.4,Math.min(.4,e.deltaY*.0012))))},{...r,passive:!1}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.gone=!0,this.eventsOut.lost()},r),document.addEventListener(`visibilitychange`,this.invalidate,r),this.observer=new ResizeObserver(this.size),this.observer.observe(e)}syncState(e){let t=this.garden.state,n=!t||t.species!==e.species;if(n&&(this.restore=void 0),!n&&t.view===`plant`&&e.view!==`plant`){let e=this.garden.lens.pose;this.restore={...e,point:e.point.clone()}}this.garden.setState(e,!this.reduced),!n&&e.view===`plant`&&t.view!==`plant`&&this.restore&&(this.garden.lens.aim(this.restore,!this.reduced,!0),this.restore=void 0),n&&(this.loading=!0,this.reported=!1,this.garden.ready.then(()=>{this.gone||this.garden.state.species!==e.species||(this.loading=!1,this.invalidate())})),this.invalidate()}setVisible(e){this.visible=e,e&&this.invalidate()}enqueue(){!this.animation&&!this.gone&&this.visible&&!document.hidden&&(this.animation=requestAnimationFrame(this.tick))}invalidate=()=>{this.dirty=!0,this.enqueue()};size=()=>{let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.garden.resize(e,t),this.garden.reframe(!1),this.restore=void 0,this.invalidate())};tick=e=>{if(this.animation=0,this.gone||!this.visible||document.hidden)return;let{lens:t,state:n,renderer:r}=this.garden,i=e-this.lastTime,a=!n.paused&&n.view!==`structure`&&(n.wind||n.roam&&t.idle||n.species!==`rose`);(a||t.animating)&&this.enqueue();let o=r.getContext();if(this.sync){if(o.clientWaitSync(this.sync,0,0)===o.TIMEOUT_EXPIRED){i>35&&(this.waited=!0),this.enqueue();return}if(o.deleteSync(this.sync),this.sync=null,n.quality===`auto`){let e=this.budget.sample(i,this.waited);e!==this.garden.adaptiveLow&&(this.garden.adaptiveLow=e,this.garden.resize(this.garden.width,this.garden.height),this.dirty=!0)}this.waited=!1}!this.dirty&&!t.animating&&(!a||i<32)||(this.garden.render(e,Math.min(i,110)/1e3),this.sync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),this.lastTime=e,this.dirty=!1,!this.loading&&!this.reported&&(this.eventsOut.ready(),this.reported=!0),n.view===`structure`&&n.section===`spread`&&this.eventsOut.project(this.garden.labelPoints()))};down=e=>{(e.button===0||e.button===2)&&(this.canvas.setPointerCapture(e.pointerId),this.garden.lens.stop(),this.start={x:e.clientX,y:e.clientY},this.contacts.set(e.pointerId,this.start),this.drag=this.contacts.size>1||e.button===2)};move=e=>{let t=this.contacts.get(e.pointerId);if(!t||!this.start||!this.drag&&Math.hypot(e.clientX-this.start.x,e.clientY-this.start.y)<5)return;this.drag=!0;let n=[...this.contacts.values()];this.contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});let r=this.garden.lens;if(n.length===2){let e=[...this.contacts.values()],t=ln(n),i=ln(e);r.zoom(cn(n)/Math.max(1,cn(e))),r.pan(i.x-t.x,i.y-t.y,this.garden.height)}else e.shiftKey||e.buttons===2?r.pan(e.clientX-t.x,e.clientY-t.y,this.garden.height):r.orbit(e.clientX-t.x,e.clientY-t.y);this.invalidate()};cancel=e=>{this.contacts.delete(e.pointerId)};up=e=>{if(this.contacts.delete(e.pointerId)&&!this.drag){let t=this.canvas.getBoundingClientRect();this.eventsOut.tap(this.garden.pick(e.clientX-t.left,e.clientY-t.top))}};reset(){this.garden.reframe(!this.reduced),this.invalidate()}zoom(e){this.garden.lens.zoom(e),this.invalidate()}orbit(e,t){this.garden.lens.orbit(e,t),this.invalidate()}async photo(){let e=this.garden,{width:t,height:n}=e,r=2560/Math.max(t,n);try{return e.resize(Math.round(t*r),Math.round(n*r),!0),e.render(performance.now()),new Promise((e,t)=>this.canvas.toBlob(n=>n?e(n):t(Error(`无法编码图片`)),`image/png`))}finally{e.resize(t,n),this.invalidate()}}dispose(){this.gone=!0,this.events.abort(),cancelAnimationFrame(this.animation),this.observer.disconnect(),this.sync&&this.garden.renderer.getContext().deleteSync(this.sync),this.garden.dispose()}};export{un as Viewer};