const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./composite-DQWOHuLk.js","./bloom-B1EDozau.js","./geometry-VX5GiFQ9.js","./three-core-CMZwUKQK.js","./shoots-AkmkMeje.js","./monocots-QFYP1-Xr.js","./woody-blooms-D7h8Ep1Y.js","./bouquet-BapZQUiI.js","./flower-parts-BwHzSJh1.js","./orchard-BPFMMZ9v.js","./waterlily-CXJ3wfx1.js","./fragrant-CnBA74Ym.js","./meadow-NdlDHSY3.js","./indoor-D6-c7W7R.js"])))=>i.map(i=>d[i]);
import{a as e,n as t,o as n}from"./index-LIa3_DSx.js";import{J as r,z as i}from"./three-core-CMZwUKQK.js";import{f as a,g as o,h as s,i as c,l,m as u,n as d,o as f,p,r as m,s as h,t as g,u as _}from"./geometry-VX5GiFQ9.js";function v(e,t,n=!1){let r=new g,i=p(1094),s=_(n?0xddbc86:8804921);function c(e,t,n,o,l){let u=e.clone().add(a(t,n,-i(.31,.89)*n)),p=e.clone().lerp(u,.55).add(a(t+1.2,i(-.33,.25)*n,-.12*n)),m=f(e,p,u,7);for(let e=1;e<m.length-1;e++)m[e].y+=i(-.04,.04)*n;if(r.tube(m,e=>o*(1-.89*e),s,d.Bark,6,t),l>0)for(let e=0;e<3;e++)c(m[3+2*e],t+i(-1.1,1.1),n*i(.46,.68),o*.44,l-1)}if(n)for(let n=-2;n<2;n++){let i=e.clone().add(o(n*t,0,0)),a=i.clone().add(o(t,0,0));r.tube(f(i,i.clone().lerp(a,.5).add(o(0,-.16,0)),a,16),e=>t*(.074+.116*Math.sin(Math.PI*e)**.54),s,d.Stem,15);for(let e=0;e<7;e++)c(i,e*2.41,t*.43,t*.015,1)}else for(let n=0;n<9;n++)c(e,n*2.41,t*i(.51,.97),t*.086,3);return r.finish()}function y(e,t){let n=new g,r=p(178),i=_(0xf3d6a0);for(let s of e){let e=s.clone().add(o(0,-.23,0));if(t)for(let t=0;t<23;t++){let r=t*2.4,s=.24*Math.sqrt(t/23),c=a(r,.68,1).normalize();n.oval(e.clone().add(a(r,s,.15)),o(.103,.235,.083),i,d.Receptacle,11,c,t)}else n.oval(e,o(.245,.307,.245),_(0xb26a38),d.Receptacle,21),n.oval(e.clone().add(o(0,.193,0)),o(.126,.193,.126),i,d.Receptacle,15);for(let o=0;o<32;o++){let s=o*2.4,c=e.clone().add(a(s,r(.02,.12),t?.05:-.225)),l=f(c,c.clone().add(a(s,.42,-.34)),c.clone().add(a(s,r(.2,.85),r(-1.3,-.7))),10);for(let e of l.slice(1))e.x+=r(-.032,.032);n.tube(l,e=>.017-.014*e,i,d.Stem,5,o)}}return n.finish()}function b(e){let t=new g,n=p(233);for(let r=0;r<15;r++){let i=r*2.4,s=e.clone().add(a(i,n(.54,1.9),n(-1.68,-.35))),c=f(e,e.clone().add(a(i,1.55,.37)),s,18);for(let[e,t]of c.entries())t.y+=.074*Math.sin(1.04*e)*e/18;t.tube(c,e=>.069-.035*e,_(0xb8c9b0),d.Stem,9,r),t.oval(c[18],o(.037,.094,.037),_(7777362),d.Stem,9,s.clone().sub(c[17]).normalize())}return t.finish()}function x(e){let t=new g,n=p(368),r=_(0xc59960);for(let i of e){let e=f(i,i.clone().add(o(-.24,-1.2,.16)),i.clone().add(o(n(-.43,.39),-3.16,n(-.37,.28))),19);t.tube(e,e=>.136*(1-e)**1.36+.011,r,d.Bark,12);for(let i=0;i<34;i++){let o=2.4*i,s=e[1+Math.floor(i*.48)],c=n(.7,1.48)*(1-i/45),l=f(s,s.clone().add(a(o,.54*c,-.12)),s.clone().add(a(o+.18,c,-n(.44,.95))),8);t.tube(l,e=>.024-.02*e,r,d.Bark,5);for(let e of[3,5,7]){let n=l[e],i=n.clone().add(a(o+Math.sin(e)*.84,.27,-.36));t.tube([n,i],e=>.007-.005*e,r,d.Bark,4)}}}return t.finish()}function S(e,t){let n=new g,r=p(864),i=_(t?0xb27539:0xd1ad75),s=t?14:64;for(let c=0;c<s;c++){let s=2.4*c,l=e.clone().add(a(s,r(.74,2.01),t?r(-3.64,-1.57):r(-1.25,-.41))),u=f(e,e.clone().add(a(s+.45,1.29,-.44)),l,13);for(let e=1;e<u.length;e++)u[e].x+=r(-.053,.053);let p=t?r(.095,.187):r(.013,.029);n.tube(u,e=>p*(.77+.42*Math.sin(4*e)-.39*e*e)+.008,i,d.Bark,t?9:5);for(let e=4;e<14;e+=2){let t=u[e],c=t.clone().add(a(s+r(-1,1),r(.26,.87),-r(.21,.65)));n.tube(f(t,t.clone().lerp(c,.66).add(o(0,.126,0)),c,5),e=>.018-.015*e,i,d.Bark,4)}}return n.finish()}var C=Math.tan(36*Math.PI/360);function w(e){return{...e,point:e.point.clone()}}function T(e,t,n){return{...e,x:n.x,y:n.y,height:e.height*(n.height/t.height)}}function E(t){return t.leaf??e(t.species).featuredLeaf??0}function D(e,t,n){return(e.target===`center`?o(0,n.center,0):n.landmarks[e.target].clone()).applyMatrix4(h(t.flowers[0]))}function O(t,r,i,a){let{species:s,view:l,section:u,info:d,photographing:f}=t,p=e(s),m=a<.93,g=r.flowers[t.selected]??r.flowers[0],_=h(g),v=l===`portrait`,y=l===`macro`,b=l===`structure`,x=n(s),S=!!p.compactCup&&!t.variety,C=!y&&p.tilt!==void 0?p.tilt:x&&!t.selected?.5:.83,w=Math.atan2(g.axis.x,g.axis.z),T=Math.asin(g.axis.y),O=0,k={point:o(0,i.center-(v?.075:0),0).applyMatrix4(_),yaw:v?0:w*(p.softYaw&&!t.selected?.32:1)+.12,pitch:v?p.portraitPitch??.2:c(T*C,-1.38,1.38),height:(y?1.52:v?2.91:3.05)*g.size},A=(y?1.08:2.37)*g.size;if(l===`plant`||l===`leaf`||b&&u===`roots`)k=l===`plant`?r.whole:l===`leaf`?r.leaves[E(t)]??r.leaves[0]:r.rootView,l===`leaf`&&p.leafPose&&E(t)===p.leafPose.index&&(k={...k,yaw:p.leafPose.yaw,pitch:p.leafPose.pitch}),A=k.height*(l===`plant`?1.15:1.06);else if(b){let e=u===`spread`,n=u===`petal`,r=i.tips[t.petal-1]??i.tip,a=n?r.clone().multiplyScalar(p.singlePetalOffset??.81):o(0,e?.13:i.center,0);k.height=(e?6.16:n?2.25:1.89)*g.size,k.pitch=c(T+(n?.17:e?-.65:.22),-1.38,1.38),k.yaw=w+(n?Math.atan2(r.x,r.z)*.54:.07),n&&p.singlePetalHeight!==void 0&&(k.height=p.singlePetalHeight*g.size),p.spathe&&!e&&(n?a.set(0,.081,-.081):a.set(t.variety?.08:.25,.454,-.163),k.yaw=w-.144,k.height=(n?2.617:1.611)*g.size),k.point=a.applyMatrix4(_),A=k.height*(e?.97:.92)}else O=-.15*g.size;S&&(v||l===`flower`)&&(k.height=2.4*g.size,A=2.08*g.size);let j=.5,M=.47;if(v&&(j=m?.5:.611,M=m?.399:.446,p.portrait&&(k.height=p.portrait.height*g.size,A=p.portrait.fit*g.size),m?k.height=Math.max(k.height,(S?3.18:3.68)*g.size):a<1.22&&(k.height*=1.11)),t.tour){let e=t.tour,n=t.wilt!==void 0,s=a>=(n?1.1:1.45);if(j=s?n&&a<1.45?.27:.32:.5,M=s?.5:m?.37:.36,!s&&n&&(M=.335),e.view===`plant`)k={...r.whole,height:r.whole.height*(s?1.18:1.5)},A=r.whole.height*(s?1.68:1.1);else if(e.cluster)k={point:o(.12,.35,-.42),height:s?4.7:5.6,yaw:.08,pitch:.21},A=s?7:4.65;else{let t=e.view===`macro`,a=e.height??(t?1.38:3.2);k={point:D(e,r,i),yaw:w,pitch:Math.min(T,1.48)-(n?.6:0),height:a*(s?1:1.14)},A=t?a*.83:s?4.35:2.55}O=0}return d&&(m?(M=.25,k.height=Math.max(7.8*g.size,k.height)):j=.317),b&&(M=m?.43:.45),f&&(j=.5,M=.47),{...k,point:k.point.clone(),height:Math.max(k.height,A/a),x:j,y:M,focus:O}}function k(e,t,n){let r=Math.atan2(Math.sin(t.yaw-e.yaw),Math.cos(t.yaw-e.yaw));return{point:e.point.clone().lerp(t.point,n),height:l(e.height,t.height,n),pitch:l(e.pitch,t.pitch,n),yaw:e.yaw+r*n,x:l(e.x,t.x,n),y:l(e.y,t.y,n),focus:l(e.focus,t.focus,n)}}var A=class{camera=new r(36,1,.027,220);pose;move;touched=!1;drift=0;distance=0;aim(e,t,n=!1){this.touched=n,!this.pose||!t?(this.pose=e,this.move=void 0,this.drift=0):this.move={from:this.pose,to:e,start:performance.now()}}stop(){this.pose&&(this.pose.yaw+=this.drift),this.drift=0,this.move=void 0,this.touched=!0}orbit(e,t){this.stop(),this.pose.yaw-=e*.006,this.pose.pitch=c(this.pose.pitch+t*.006,-1.552,1.552)}pan(e,t,n){this.stop();let r=this.pose.height/n;this.pose.point.addScaledVector(o(1,0,0).applyQuaternion(this.camera.quaternion),-e*r).addScaledVector(o(0,1,0).applyQuaternion(this.camera.quaternion),t*r)}zoom(e){this.stop(),this.pose.height=c(this.pose.height*e,.48,110)}update(e,t,n,r,i){if(this.move){let{from:e,to:t,start:r}=this.move,i=(n-r)/890;this.pose=k(e,t,u(i)),i>=1&&(this.move=void 0)}let{x:o,y:s,point:l,yaw:d,pitch:f,height:p}=this.pose;this.distance=p*.5/C,this.drift=i&&!this.touched?.06*Math.sin(r*.156):0;let m=a(d+this.drift,Math.cos(f),Math.sin(f));this.camera.position.copy(l).addScaledVector(m,this.distance),this.camera.lookAt(l),this.camera.near=c(this.distance*.015,.012,1),this.camera.far=Math.max(220,this.distance*3.1),this.camera.setViewOffset(e,t,e*(.5-o),t*(.5-s),e,t),this.camera.updateMatrixWorld()}get animating(){return!!this.move}get idle(){return!this.touched}},{sin:j,cos:M,abs:N,PI:P}=Math;function F(e,t,n){if(t<=.62)return 0;let r=u((t-.62)/.38),i=e-.43*j(n);return r*(1-e*e)*(.54*j(11*e+n)+.22*j(19*e-2*n)-1.35*Math.exp(-12*i*i))}var I=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let d=e+n,f=o*o,p=Math.min(1,s*(1-.265*f**3-.079*f+.028*o*j(d))),m=u((p-.66)/.34),h=u(c*(1.27-.24*t)),g=j(p*P),_=.5*j(5*o+n)+.26*j(10*o+d)+.14*M(16*o+3*n)+.05*j(28*o+e)+.025*j(51*o+d),v=_*(.13+.87*m)*(1-t*.6),y=(1-t)**1.08,b=(.006+.984*y)*i,x=((.022+.08*y)*(1-p)+b*(.73*(1-(1-p)**2.34)+.24*m+.03*p+g*(.3*t**1.4-.035*y)))*(1+((.128+.24*t)*o+.042*j(o*3+n)-.059*f)*p+.078*v)+.069*p*g,S=(.54+t*.39-.087*t**4)*(1-(1-p)**(1.03+.32*y)),C=(.114*y**1.7+.089*y)*m**1.6,w=u(c*2-1),T=w>0&&t<.19?.033*w*u(1-t/.19)*F(o,s,n):0,E=S-C+T+(-.054*o+.028*f+.081*v+.033*j(d))*p,D=e+o*((.89+.51*t)*r*(.72+.28*j(s*2.1))*(1-.11*w*m))+(.38+.58*t)*p+.054*_*p,O=(.28-.155*t)*(.24*(1-p)+j(P*p*.96)**.73);return a(D,l(O,x,h),l(p*(.86-.1*t),E,h))},L=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let l=s*(1-(.043+t*.07)*o*o),d=u(c*(1.28-.25*t)),f=(1.602-t*.79+.048*M(n))*d,p=j(P*l)**.84,m=(.12-t*.06)*(1-l)+i*l*j(f)+p*(.32-.29*d)*(1-.32*t),h=l*i*M(f)+.16*d*j(P*l*.88),g=r*(.36-.104*t)*(.017+j(P*l**.86)**.67),_=(.095*o*o+.028*o+.007*j(8*o+n))*p;return a(e,m-_*M(f),h+_*j(f)).add(a(e+P*.5,g*o+.025*l*j(n)))},R=({angle:e,phase:t,width:n,length:r},i,o,s)=>{let c=o*(1-.25*i**4-.084*i*i+.026*i*j(t));if(s===0){let t=o*(.986-.09*i*i),r=.3*j(P*t)**.78*(1+.09*i);return a(e+.2*t+.84*i*n,r,.91*t)}let d=u(s*1.18),f=.025*j(8*i+t)+.014*j(17*i+e),p=.18*j(P*c)+.22*c+.085*i*c+.16*i*i*c,m=F(i,o,t),h=l(.31*j(P*c),.07+r*(.89*c+.04*f)+.016*m,d),g=l(.91*c,p-.17*c**6+f*c**2+.054*m,d),_=l(.23,.584,d)*n*j(P*c**1.19*.83)**.8;return a(e+.2*c,h,g).add(a(e+1.68,i*_))},z=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let l=o-.026*j(n),d=(.118+.021*M(n)-.026*t)*Math.exp(-l*l*43),f=s*(1-.31*o**4-.072*o**2+.04*o*j(n))-d*s**5,p=u(c*(1.16-.16*t)),m=(1.48+.13*j(n)-.72*t)*p,h=j(P*f),g=.13*o*o+.05*o*j(e)+.044*j(o*5+n)*f**3,_=f*i*j(m)+.31*(1-p)*h-.75*g*f*M(m),v=f*i*M(m)+(g+.05)*f*j(m)+.04*h,y=r*(.535-.24*t)*(.035+j(P*f**1.34*.9)**.68),b=a(e,_,v).add(a(e+P*.5,o*y+f*.034*j(n)));if(p===1)return b;let x=s*(.992-.15*o**4-.035*o*o+.009*o*j(n)),S=(.29-.13*t)*(.15*(1-x)+j(P*x)**.72)*(1+.08*o);return a(e+.9*o*r+.37*x,S,(.83-.09*t)*x).lerp(b,1-(1-p)**2)};function B(e,t){return e===`rose`&&!t?{shape:I,rings:[5,6,6,5,5,4,3],center:.44,colors:[0xa3052d,0xff6782,0xffb8b4]}:e===`rose`?{shape:R,rings:[5],center:.22,colors:[0xfab530,0xffae57,0xfb4264]}:e===`lotus`&&!t?{shape:L,rings:[5,6,5,3],center:.33,colors:[0xffe487,0xffeedf,0xf45f99]}:e===`lotus`?{shape:L,rings:[6,6,5,5,4],center:.33,colors:[0xf4ed82,0xfffcef,0xfffbe8]}:t?{shape:z,rings:[6,6,6,5,4],center:.27,colors:[0xb62254,0xf67da5,0xffc3d9]}:{shape:z,rings:[5],center:.18,colors:[0xd53764,0xffd7df,0xfff5f1]}}function ee(e,t,n){let r=t===`lotus`,i=_(t===`cherry`?0xb04751:6982968),c=r?4:5;for(let o=0;o<c;o++){let s=o*m/c,f=(e,n,i)=>{let o=e*2-1,c=t===`cherry`?.078+.29*j(P*n*.65):(r?.5:.4)*(.22*(1-n)+j(P*n)**.81),u=r?1.14:t===`cherry`?.47:.98,d=r?.62:t===`rose`?.64:.34,f=.02*j(n*9+s),p=.05+d*n+f,m=t===`cherry`?.99:.63*i+.36;return a(s+o*(.791-.781*(n*m)**(1.3+.48*j(s))+.042*j(n*26)),l(c,p,i),l(-.05+n*u,-.058-n*.12+.14*j(P*n)+f+n*n*.19*j(s),i))};e.grid(n?8:3,n?19:5,d.Sepal,o,-2,(e,t)=>({p:f(e,t,1),bud:f(e,t,0),half:f(e,t,.85),tint:i.clone().lerp(_(7225125),u((t-.72)*3)),offset:a(s,.42,-.54),occlusion:.52+.44*t}))}e.oval(o(0,-.11,0),o(.128,.15,.128),i,d.Receptacle,n?16:7,s,0,-2,()=>({offset:o(0,-.54,0)}))}function V(e,t,n,r,i,c,l){let f=[o()];for(let e of[6,12])for(let t=0;t<e;t++)f.push(a(m*(t+(e===6?.5:0))/e,n*e/15));let p=e=>t+.037*(1-e**4),h=_(0xbd720e);e.grid(l,c?20:10,d.Receptacle,1,-3,(e,t)=>{let o=a(e*m,t*n),s=1/0;for(let e of f)s=Math.min(s,o.distanceToSquared(e));let c=1-u(s/.027**2);return o.y=p(t)-.012*c,{p:o,tint:r.clone().lerp(h,.65*c),offset:i}});for(let[t,r]of f.entries())r.y=p(r.length()/n)-.007,e.oval(r,o(.012,.009,.012),_(0xaeb634),d.Pollen,c?8:5,s,t,-3,()=>({offset:i}))}function H(e,t,n,r){let i,c=p(522),l=t===`lotus`,h=r===`close`,g=l?.35:n?.19:.27,v=l?g:g*.34,y=r===`far`?0:(h?1:.39)*(l?154:t===`rose`?85:33),b=o(0,.33,0),x=l?.19:n?.038:.042,S=()=>({offset:b}),C=_(0xffb21c),w=_(0xffefa6),T=_(l?0xffdf52:0xced45a),E=l&&r!==`far`,D=E?h?48:24:h?32:9;if(e.tube([o(),o(0,v*.74,0),o(0,v,0)],e=>x*(.49+.51*e),T,d.Receptacle,D,1,-3,S),E?V(e,g,x,T,b,h,D):e.oval(o(0,v,0),o(x,.036,x),T,d.Receptacle,h?32:8,s,1,-3,S),!l&&r!==`far`){let n=t===`cherry`?1:13;for(let t=0;t<n;t++){let r=.012*Math.sqrt(t),i=a(t*2.4,r*.66,v-.012),c=a(t*2.4+.14,r,g+.065+.02*M(t*1.44)),l=n===1?.013:.006,u=i.clone().lerp(c,.6).add(o(.012,0,.006));e.tube(f(i,u,c,6),l,_(0xe1ea94),d.Filament,6,t,-3,S),e.oval(c,o(l*1.89,l*1.16,l*1.68),_(0xcacc69),d.Pollen,9,s,t,-3,S)}}for(let t=0;t<y;t++){let r=t*2.39996+c(-.04,.04),p=c(),_=a(r,x*(l?.4:.66),.03),v=x+(n?.048:.21)*(.21+.8*p),y=a(r+c(-.1,.1),v,g+c(.009,n?.081:.16)-.11*p);l&&t===0&&(i=y);let b=l?a(r+.045*j(t),v*.96,y.y*(.52+.09*p)):a(r,v*.75,y.y*.84),S=a(r,.21,.22),T=c(.004,.009)*(h?1:1.55),E=e=>{let t=l?u((e.y-.04)/.28)*p*.65:1,n=1-.62*t,r=1-.38*t;return{bud:o(e.x*n,e.y,e.z*n),half:o(e.x*r,e.y,e.z*r),offset:S}};e.tube(f(_,b,y,h?5:2),l?e=>T*(1.22-.45*e):T,w,d.Filament,h?5:3,p,-1,E);let D=C.clone().lerp(w,c(0,.61));if(e.oval(y,o(.013,l?.038:.025,.014),D,d.Pollen,h?7:4,y.clone().sub(b).normalize(),p,-1,E),h)for(let t=0;t<3;t++){let n=y.clone().add(a(c(0,m),.011,c(-.014,.014)));e.oval(n,o(.005,.004,.005),C,d.Pollen,4,s,t,-1,E)}}return i}function U(e,t,n){let{shape:r,rings:i,center:c,colors:l}=B(e,t),[f,h,v]=l.map(_),y=i.reduce((e,t)=>e+t,0),b=n===`close`,x=n===`far`,S=e===`lotus`,C=new g(!0),w=p(88+t),T=p(527+t),E=e===`cherry`&&x,D=E?4:b?40:x?5:14,O=E?2:b?30:x?4:12,k=0,A=[],j,M;i.forEach((e,t)=>{for(let n=0;n<e;n++,k++){let c=y===5?0:(t+.78*n/e)/(i.length-.3),l=n/e*m+2.41*t-.95+w(-.09,.09),p={angle:l,layer:c,phase:w(0,m),width:w(.96,1.055),length:w(.955,1.065)*(r===I?1:1-.21*c)},g=k+1,_=w(),M=a(l,1.07-.43*c,.34-c*.53),P=c*.32+_*.045,F=h.clone().lerp(v,w(0,.17));if(E&&t!==0&&t!==i.length-1||x&&t>0&&t%2&&t<i.length-1)continue;let L=(e,t,n)=>{let i=e*2-1;return r(p,i,t,n)};if(C.grid(D,O,d.Petal,_,g,(e,t)=>{let n=e*2-1,i=f.clone().lerp(F,u(t*(S?3.25:1.7))).lerp(v,u((t+.18*N(n)-(S?.62:.42))*1.42)*(1-c*.48));r===I&&i.lerp(f,c*c*.28);let a=(.21+.79*u(t*1.15))*(1-c*(r===I?.32:.05));return{p:L(e,t,1),half:L(e,t,.5),bud:L(e,t,0),tint:i,offset:M,occlusion:a,phase:P}}),k===0&&(j=L(.5,1,1)),A.push(L(.5,.71,1)),b&&k<16)for(let e=0;e<(k%3==0?10:4);e++){let e=T(.135,.865),t=T(.52,.962),n=L(e,t,1),r=.003+(S?.036:.028)*T()**4.5,i=L(e,t,0),a=L(e,t,.5);C.oval(n,o(r,r,r),F.clone().lerp(v,t*.54),d.Drop,r>.012?14:7,s,_,g,e=>({bud:e.clone().sub(n).add(i),half:e.clone().sub(n).add(a),offset:M,phase:P}))}}}),E?(C.oval(o(0,-.052,0),o(.18,.19,.18),_(0xb6515a),d.Sepal,4),C.oval(o(0,.16,0),o(.117,.16,.117),_(0xfabd56),d.Pollen,4)):(ee(C,e,b),M=H(C,e,!S&&y>8,n));let P=A[0],F={detail:M??j??P,heart:o(0,S?.387:e===`rose`?t?.3:.66:y===5?.32:.24,0)};return{shape:C.finish(),petals:y,center:c,tip:P,tips:A,landmarks:F,labels:[{name:`花瓣`,point:P.clone().add(a(-.95,1.07,.34))},{name:`雄蕊`,point:o(S?.46:.287,y>8&&!S?.432:.57,.08)},{name:S?`花托`:`雌蕊`,point:o(0,S?.71:y>8?.59:.675,0)},{name:`花萼`,point:o(-.04,-.68,.16)}]}}var{sin:W,cos:G,PI:K}=Math,q=(e,t,n=.12,r=0)=>({point:e,height:t,pitch:n,yaw:r}),J=(e,t,n=1,r=1,i=0)=>({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:0});function Y(e,t,n,r,i,a,c,l=!1){let u=-1-t.length,f=r.length(),p=r.clone().normalize(),m=o(.14*W(a),.89,.48+.4*G(a)).cross(p).normalize(),h=p.clone().cross(m),g=_(l?9009202:2511406).lerp(_(l?0xbbee68:6723383),.41+.34*W(a*55)),v=(e,t)=>{let o=c&&Math.abs(e)>.95?t*19%1*.11:0,s=i*(.005+W(K*t**.82)**.85)*(1-o),l=.042*W(12*t+a)+.014*W(t*46),u=s*(.16*Math.abs(e)-e*e*.21+e*l+e*(t-.5)*.53);return n.clone().addScaledVector(r,t).addScaledVector(m,s*e).addScaledVector(h,f*(.111*W(t*K)-.13*t*t)+u)};if(e.grid(c?10:4,c?58:9,d.Leaf,a,u,(e,t)=>({p:v(e*2-1,t),tint:g,occlusion:.68+.32*t})),c){let t=Array.from({length:15},(e,t)=>v(0,t/14));e.tube(t,e=>(.013-e*.012)*f,_(9349709),d.Stem,5,a,u);for(let t=0;t<5;t++){let n=.18+t*.145,r=(t%2?1:-1)*(.3+.13*G(a*32+t)),i=f*(.003+.015*W(t+a)**6);e.oval(v(r,n),o(i,i,i),g,d.Drop,12,s,a,u)}}t.push(q(v(0,.52),f*1.41,l?.93:.84,p.x*.56))}function X(){let e=new g,t=p(397),n=[],r=[J(o(),o(-.29,.69,.73)),J(o(1.29,-.39,-.71),o(.38,1,.01),.73,.17,2),J(o(-2.34,-.92,-3.2),o(-.37,.85,.53),.79,.75),J(o(2.2,-1.38,-2.25),o(.3,.67,.4),.86,.92,1.4),J(o(-.45,-1.66,-2.33),o(-.3,1,-.5),.94,.39,1.9)],i=o(.75,-7.82,-1.82);for(let e=0;e<16;e++){let n=e*2.4,o=i.clone().add(a(n,t(2.1,4.5),t(2.86,5.75)));o.z>-.4&&(o.y-=.7),r.push(J(o,a(n,.82,1),t(.53,.88),t(.08,1),n))}let c=_(6586419);function l(r,i,a,o){let l=r.clone().addScaledVector(i,a*.65),u=i.clone().cross(s).normalize(),f=t(0,16);e.tube([r,l],e=>(.016-.008*e)*a,c,d.Stem,6),Y(e,n,l,i.clone().multiplyScalar(a*.87),a*.254,f,o);for(let t of[-1,1]){let s=r.clone().lerp(l,.48+t*.04);Y(e,n,s,i.clone().multiplyScalar(a*.47).addScaledVector(u,a*.52*t),a*.184,f+t*.84,o)}}return r.forEach(({base:n,axis:r},s)=>{let u=n.clone().add(o(t(-.37,.4),-t(1.3,2),-t(.3,1.07)));s===0&&u.set(.38,-2.3,-.29);let p=n.clone().addScaledVector(r,-.109),m=f(i,u,p,18);m[17]=p.clone().addScaledVector(r,-.14),e.tube(m,e=>.038+(.046+.008*W(s))*(1-e),c,d.Stem,10,s),s===0&&(l(m[16],o(-.97,.152,-.198),1.27,!0),l(m[15],o(.94,.296,.012),1.18,!0),l(m[14],o(-.52,.04,.84),1.43,!0));for(let n=0;n<6;n++){let r=2.41*n+s,i=m[5+2*n-(s===0?3:0)];l(i,a(r,.92,t(.08,.6)),t(.58,1.04),s<2&&n>=4);let c=i.clone().add(a(r+2.8,.103,-.052));e.tube([i,i.clone().lerp(c,.6).add(o(0,.032,0)),c],e=>.043*(1.01-e),_(0x9c5835),d.Stem,6)}}),{stems:e.finish(),roots:v(i,2.37),flowers:r,leaves:n,ground:i.y,whole:q(o(.5,-3.56,-1.73),11.6),rootView:q(i.clone().add(o(0,-1.05,0)),7.9)}}function Z(){let e=new g,t=p(44),n=[],r=[J(o(),o(-.14,.98,.13)),J(o(1.66,-.44,-1.6),o(.17,1,.1),.75,.13,1.1),J(o(-2.81,-.36,-2.64),o(-.24,1,-.1),.86,.83,2.3),J(o(3.41,-.69,-3.66),o(.1,1,-.26),.82,.64,2),J(o(.7,-1.21,-4.09),o(-.05,1,-.2),.85,.98,.5)],i=-3.82,l=o(0,-4.66,-.7);function u(n,r){let i=o(c(Math.round(n.x/1.38),-2,2)*1.38,l.y,l.z),a=n.clone().add(o(t(-.46,.34),-(n.y-l.y)*.79,t(-.2,.21)));e.tube(f(i,a,n,15),r,_(7771463),d.Stem,10)}r.forEach(e=>u(e.base,.036));let h=o(-1.63,-.71,.08);u(h,.033);let y=_(9742397);e.tube([h,h.clone().add(o(0,.38,0))],e=>.04+e**.62*.27,y,d.Receptacle,24),e.oval(h.clone().add(o(0,.38,0)),o(.311,.029,.311),y,d.Receptacle,26);for(let t=0;t<20;t++){let n=h.clone().add(a(t*2.4,Math.sqrt(t)*.057,.404));e.oval(n,o(.041,.019,.041),_(4808227),d.Pollen,8)}for(let r=0;r<18;r++){let c=2.4*r,l=t(1.21,1.92),f=a(c,t(2.3,5.1),r%3==0?-3.774:t(-3.31,-1.51));f.z-=1.34,r===0&&f.set(-1.55,-1.55,.22),r===1&&f.set(1.56,-1.44,.4),r===2&&f.set(-.46,-1.26,-2.69),u(f,.033);let p=f.y<-3.71?0:t(-.43,.51),h=_(1791298).lerp(_(9353800),t(0,.85));function g(e,t){let n=e*m,o=.65*W(4*n+c)+.32*G(7*n+r)+.13*W(13*n),s=l*t*(1+.043*o+.006*W(19*n)),u=.09*o*t**3+.007*G(n*22)*t;return a(n,s,Math.max(i-f.y,(.19*t**.54+u+p*t*W(n))*l)).add(f)}if(e.grid(r<3?136:82,r<3?15:7,d.Pad,r,-1-r,(e,t)=>({p:g(e,t),tint:h,occlusion:.55+.45*t})),r<5)for(let n=0;n<15;n++){let n=g(t(),t(.11,.92)),i=t(.01,.061);e.oval(n,o(i,i,i),h,d.Drop,15,s,r,-1-r)}n.push(q(f,l*2.74,1.08,.54))}return{stems:e.finish(),flowers:r,leaves:n,ground:i,roots:v(l,1.38,!0),whole:q(o(0,-1.65,-1.26),10.8,.33),rootView:q(l,7.32,.22)}}function te(){let e=p(725),t=new g,n=[],r=o(4.1,-30,-16.2),i=o(2.1,-17.4,-15.5),s=_(5715753),u=_(9196091),m=_(0xa35b47),h=[],y=f(r,o(5.87,-21.5,-17.7),i,16);t.tube(y,e=>1.28-.69*e+.28*Math.exp(-e*11)+.084*G(11*e),s,d.Bark,26);for(let e=0;e<7;e++){let n=e*2.39,i=r.clone().add(a(n,2.9+.52*W(n),-.19)),o=r.clone().add(a(n+.12,.91,.35));t.tube(f(y[3],o,i,7),e=>.7-.49*e,s,d.Bark,8,e)}function b(e,n){h.push(n);let r=n.base,i=r.clone().addScaledVector(n.axis,-.52*n.size);i.y+=n.size*(.18+.08*W(n.spin));let a=h.length<8;t.tube(f(e,i,r,a?6:2),e=>n.size*(.023+.012*e**3),m,d.Stem,a?8:4)}let x=o(.38,.43,-1.06),S=f(i,o(8.8,-3.2,-8.42),x,28);t.tube(S,e=>l(.76,.091,e),s,d.Bark,14),b(x,J(o(),o(-.08,.45,1))),b(x,J(o(-1.17,.58,-.73),o(-.68,.38,.62),.76,.93,1)),b(x,J(o(.97,.89,-.82),o(.31,.87,.32),.68,.62,2)),b(x,J(o(.11,1.25,-1.41),o(-.21,1,.12),.71,.18)),b(S[26],J(o(1.21,-.52,-.31),o(.28,-.58,.84),.8,1,.28)),b(S[26],J(o(1.75,-.02,-.79),o(.66,.31,.41),.68,.29)),Y(t,n,S[26],o(1.77,-.33,.32),.49,.48,!0,!0);let C=[],w=h.map(({base:e,axis:t,size:n})=>({center:e.clone().addScaledVector(t,.28*n),size:n}));function T(t,n,r){let i=e(2.1,4.2);for(let o=0;o<i;o++){let i=r+o*2.39,s=a(i,1,e(-.94,.74)).normalize(),c=t.clone().addScaledVector(s,n*e(.86,1.24)),l=J(c,s,n*e(.68,1.1),e()<.16?.24:e(.72,1),i),u=c.clone().addScaledVector(s,.28*l.size);w.some(e=>e.center.distanceToSquared(u)<(.59*(e.size+l.size))**2)||(l.openness>.5&&(l.openness=.72*l.openness+.28*(.81+.19*W(r+t.y))),w.push({center:u,size:l.size}),b(t,l))}e()<.28&&C.push({at:t,size:n,angle:r})}function E(n,r){for(let i=0;i<7;i++){let o=n[Math.floor((n.length-1)*(.26+.12*i))],c=r+2.4*i,p=o.clone().add(a(c,e(2.6,5.8),e(-.62,5.92))),m=f(o,o.clone().lerp(p,.48).add(a(c+1.21,.83,.44)),p,7);t.tube(m,e=>l(.22,.043,e),u,d.Bark,7);for(let n=0;n<5;n++){let r=m[2+n],i=r.clone().add(a(c+n*2.32,e(.98,2.8),e(-1,2.02)));t.tube([r,i],e=>.07-e*.041,s,d.Bark,5),T(i,e(.32,.63),c+n),e()<.86&&T(r.clone().lerp(i,e(.32,.62)),e(.26,.57),c+n+.94)}T(p,.51,c)}}for(let n=0;n<12;n++){let r=2.4*n+.57,o=y[Math.min(16,8+Math.round(n*.81))],c=17-n*1.13+e(-1.38,1.38),u=i.clone().add(a(r,c,e(3.5,7)+n*1.12));u.z=Math.min(u.z,-6.22);let p=o.clone().add(a(r+.26,c*.38,e(4.1,9.34))),m=f(o,p,u,15);for(let e=1;e<15;e++)m[e].add(a(r+1.45,.43*W(e*.69+n),.28*G(e*.9+n)));t.tube(m,e=>l(.57,.082,e),s,d.Bark,12,r),E(m,r)}E(S.slice(0,22),.75);let D=o();for(let{at:e,size:r,angle:i}of C){let o=w.filter(t=>t.center.distanceToSquared(e)<(2.6*r+t.size)**2),s,l=.46;for(let t=0;t<10;t++){let n=a(i+1.2+t*2.4,r*1.92,r*(.48+.85*W(t*1.7))),u=n.lengthSq(),d=1/0;for(let t of o){D.copy(t.center).sub(e);let i=c(D.dot(n)/u),a=r*(.05+.54*W(i*K)+.23*i*i);if((d=Math.min(d,(D.addScaledVector(n,-i).length()-a)/t.size))<=l)break}if(d>l&&(s=n,l=d),l>.85)break}s&&Y(t,n,e,s,r*.53,i,!1,!0)}return{stems:t.finish(),flowers:h,leaves:n,ground:r.y,roots:v(r,7.23),whole:q(o(2.6,-11.2,-14.2),49.4,.036),rootView:q(r.clone().add(o(0,-2.6,0)),21)}}function ne(e){let t=e===`rose`?X():e===`lotus`?Z():te();return t.flowers.forEach((e,t)=>{e.id=t}),t}var Q=new Map,$=new Map;for(let e of[`rose`,`lotus`,`cherry`])Q.set(e,{bloom:(t,n)=>U(e,t,n),plant:()=>ne(e)});function re(e){return Q.get(e)}async function ie(e){switch(e){case`sunflower`:case`chrysanthemum`:{let[n,{shoots:r}]=await Promise.all([t(()=>import(`./composite-DQWOHuLk.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),t(()=>import(`./shoots-AkmkMeje.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:n[e],plant:r[e]}}case`tulip`:case`lily`:case`orchid`:{let[n,{shoots:r}]=await Promise.all([t(()=>import(`./monocots-QFYP1-Xr.js`),__vite__mapDeps([5,1,2,3]),import.meta.url),t(()=>import(`./shoots-AkmkMeje.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:n[e],plant:r[e]}}case`hydrangea`:case`plum`:case`peony`:case`camellia`:{let[n,{shoots:r}]=await Promise.all([t(()=>import(`./woody-blooms-D7h8Ep1Y.js`),__vite__mapDeps([6,1,2,3]),import.meta.url),t(()=>import(`./shoots-AkmkMeje.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:n[e],plant:r[e]}}case`rugosa`:case`carnation`:case`lisianthus`:case`lactiflora`:{let n=await t(()=>import(`./bouquet-BapZQUiI.js`),__vite__mapDeps([7,1,2,3,8,4]),import.meta.url);return{bloom:n[e],plant:()=>n.bouquet(e)}}case`peach`:case`magnolia`:case`crabapple`:{let n=await t(()=>import(`./orchard-BPFMMZ9v.js`),__vite__mapDeps([9,1,2,3,8,4]),import.meta.url);return{bloom:n[e],plant:t=>n.orchard(e,t)}}case`waterlily`:{let e=await t(()=>import(`./waterlily-CXJ3wfx1.js`),__vite__mapDeps([10,1,2,3,8,4]),import.meta.url);return{bloom:e.waterlily,plant:e.pool}}case`jasmine`:case`gardenia`:case`osmanthus`:case`lilac`:{let n=await t(()=>import(`./fragrant-CnBA74Ym.js`),__vite__mapDeps([11,1,2,3,8,4]),import.meta.url);return{bloom:n[e],plant:t=>n.fragrantPlant(e,t)}}case`daisy`:case`cosmos`:{let n=await t(()=>import(`./meadow-NdlDHSY3.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:n[e],plant:()=>n.flowerBed(e)}}case`rapeseed`:{let e=await t(()=>import(`./meadow-NdlDHSY3.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:e.rapeseed,plant:e.canola}}case`clivia`:{let e=await t(()=>import(`./indoor-D6-c7W7R.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.clivia,plant:e.fan}}case`anthurium`:{let e=await t(()=>import(`./indoor-D6-c7W7R.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.anthurium,plant:e.spikes}}case`narcissus`:{let e=await t(()=>import(`./indoor-D6-c7W7R.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.narcissus,plant:e.daffodils}}default:return Q.get(e)}}function ae(e){let t=Q.get(e);if(t)return Promise.resolve(t);let n=$.get(e);return n||(n=ie(e).then(t=>(Q.set(e,t),$.delete(e),t),t=>{throw $.delete(e),t}),$.set(e,n)),n}function oe(){return{mirror:{value:null},reflecting:{value:!1},waterReflection:{value:!1},radiance:{value:null},hasSky:{value:0},roseVenation:{value:!1},colorShift:{value:!1},habitatYaw:{value:0},winter:{value:0},indoor:{value:!1},skyLift:{value:.28},extent:{value:19},spathe:{value:!1},tigerSpots:{value:!1},mottled:{value:!1},sunlight:{value:o()},ambient:{value:o()},sunDir:{value:o()},studio:{value:0},exposure:{value:1},haze:{value:.012},scenery:{value:1},ground:{value:0},origin:{value:o()},pond:{value:!1},clockTime:{value:0},breeze:{value:1},progress:{value:1},wilt:{value:-1},otherProgress:{value:1},isolate:{value:0},inspection:{value:0},picking:{value:!1},chosenPetal:{value:1},chosen:{value:0},spread:{value:0},peelCount:{value:0},depthAmount:{value:1},rayMatrix:{value:new i},mainVP:{value:new i},shadowVP:{value:new i},shadowUnit:{value:0},shadowRange:{value:0},shadowDepth:{value:null}}}function se(e,t,n){e.roseVenation.value=!!t.roseVenation,e.colorShift.value=t.colorShiftVariety===n,e.spathe.value=!!t.spathe,e.tigerSpots.value=t.tigerSpotsVariety===n,e.mottled.value=t.mottledVariety===n}var ce=`uniform sampler2D radiance;
uniform vec3 sunlight, sunDir, ambient;
uniform float exposure, studio, hasSky, habitatYaw;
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
`,le=`attribute vec3 tint;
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
uniform bool colorShift;
// Negative outside the rose life cycle. Only the featured flower ages.
uniform float wilt;
uniform float spread, peelCount, chosenPetal;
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
    if (wilt >= 0. && !mainBloom) amount = 1.;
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
      if (colorShift)
        pigment = mix(vec3(1., .89, .47), mix(pigment,vec3(.92,.18,.24),.39 * uv.y), t*t);
    }
    if (wilt > 0. && mainBloom && (form.x == 3. || form.x == 6.)) {
      // Petals and their dew share a spatial bend and the same per-petal seed.
      // Differentiate the displacement so the normal follows the drooping rim.
      float age = wilt * (1. - .55 * movement.w);
      vec2 axis = normalize(movement.xz);
      vec2 across = vec2(-axis.y, axis.x);
      float wave = dot(p.xz, across) * 24. + form.z * 16.;
      float bend = age * (.49 + .19 * form.z + .028 * sin(wave));
      float radius2 = dot(p.xz, p.xz);
      vec2 slope = 2. * bend * p.xz + radius2 * age * .672 * cos(wave) * across;
      float shrink = 1. - .12 * age;
      p.y -= radius2 * bend;
      p.xz *= shrink;
      n.xz = (n.xz + slope * n.y) / shrink;
      if (form.x == 3.) {
        float edge = max(uv.y, abs(uv.x * 2. - 1.));
        float dry = smoothstep(.64, 1., edge + .05 * sin(wave));
        pigment = mix(pigment, vec3(.32, .135, .061), age * (.30 + .61 * dry));
      }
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
`,ue=`varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;
uniform float haze;
uniform bool picking, reflecting, roseVenation, tigerSpots, mottled, spathe;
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

// Taper the midrib into the tip and stagger secondary veins on opposite sides.
float roseVeins(vec2 uv, float seed) {
  float x = abs(2. * uv.x - 1.);
  float t = uv.y;
  float midrib = exp(-x * mix(46., 138., t));
  float arc = t - x * (.21 - .09 * t) + .045 * x * x;
  float phase = arc * 7. + .13 * sin(arc * 13. + seed) + .18 * (uv.x - .5);
  float distanceToRib = abs(fract(phase + .5) - .5);
  float ribWeight = 1. - smoothstep(.045, .18, fwidth(phase));
  float ribs = exp(-distanceToRib * (15. + 13. * x)) * ribWeight;
  float webPhase = phase * 3. + 2.5 * x;
  float branches = abs(fract(webPhase + .5) - .5);
  float web = exp(-branches * 14.) * (1. - smoothstep(.03, .195, fwidth(webPhase)));
  return min(1., midrib + (.63 * ribs + .16 * web) * (1. - smoothstep(.55, 1., x)));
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
    // Fade frequencies separately as each pixel covers more of the blade.
    float footprint = fwidth(line);
    float fineWeight = 1. - smoothstep(.006, .023, footprint);
    float fine = (noise(vec2(line * 65., v * 4.1)) - .5) * fineWeight;
    // Keep microscopic texture attached to the petal during opening and wind.
    grain = (noise(uv * vec2(320., 240.) + seed * 32.) - .5) *
      (1. - smoothstep(.0015, .005, max(fwidth(uv.x), fwidth(v))));
    float tributary = noise(vec2(uv.y * 8., u * 14. + .32 * v)) - .5;
    float capillary = pow(abs(sin(line * 35. + 1.4 * wrinkle + tributary * .75)), 25.);
    capillary *= .14 + .86 * (1. - smoothstep(.24, .9, v));
    capillary *= 1. - smoothstep(.012, .046, footprint);
    float fineRidge = fineWeight * sin(line * 136. + v * 2. + fine * 2.);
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
    // A thicker base and ribs cast soft lines through the backlit blade.
    float blade = smoothstep(.04, .94, v);
    through = mix(.46, .76, blade) + .19 * thin - .17 * capillary;
    glint = .039 * thin + fresnel * .052;
    if (spathe && kind == 3.) {
      spec = .29;
      power = 48.;
      through = .32;
      rough = .081;
      albedo = mix(albedo, pigment, .66);
      glint = .053*fresnel;
    }
  } else if (kind == 2. || kind == 8. || kind == 5.) {
    float vein = roseVenation && kind == 2. ? roseVeins(uv, seed) : leafVeins(uv);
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
  // An ivory blade transmits nearly neutral light. The stronger warm
  // scatter belongs to anthocyanin-rich petals, not the white tepals.
  float white = smoothstep(.68, .96, min(albedo.r, min(albedo.g, albedo.b)));
  vec3 velvet = kind == 3. ? mix(vec3(1., .48, .57), vec3(.88,.95,1.), white)
                            : vec3(1., .98, .79);
  vec3 wrap = mix(velvet, vec3(1.), shadow.y);
  vec3 key = sunlight * (diffuse * (.32 * shadow.y + .68 * shadow.x)
             + through * (.15 + .78 * back) * (.12 + .88 * shadow.y) * velvet);
  vec3 lit = rgb * (sky * wrap + key * occlusion) +
    sunlight * (highlight * spec * (.16 + .84 * shadow.x) + rough * fresnel * .28);
  lit += ambient * glint;
  if (kind == 3. || kind == 12.) {
    lit *= mix(vec3(1.1,.94,.98), vec3(.91,.98,1.09), white) * (.93 + .14 * shadow.x);
    lit += .135 * sunlight * rgb * velvet * (.65 + .35 * shadow.y) * occlusion;
    lit += .016 * sunlight * vec3(1., .45, .39) * pow(tex.y, 3.);
    lit.gb *= .89 + .11 * shadow.y;
  } else if (kind == 2. || kind == 8. || kind == 5. || kind == 0.) {
    lit *= vec3(.28,.45,.76);
  }
  if (spathe && kind == 3. && studio < .5) {
    vec3 sheen = min(environment(reflect(-V, N), 3.2), vec3(1.));
    lit += sheen * (ambient + sunlight * .2) * (.067 + .21 * fresnel);
  }
  float fog = 1. - exp(-haze * max(0., distance(world, cameraPosition) - 5.));
  lit = mix(lit, ambient * vec3(.17,.32,.24), fog);
  gl_FragColor = vec4(develop(lit), 1.);
}
`;export{x as _,se as a,A as c,T as d,D as f,v as g,S as h,oe as i,w as l,y as m,le as n,re as o,b as p,ce as r,ae as s,ue as t,O as u};