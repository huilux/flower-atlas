const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./composite-DBmyHkXP.js","./bloom-itvZ9g9l.js","./geometry-B-_O14v9.js","./three-core-CMZwUKQK.js","./shoots-x0UDn2GE.js","./monocots-DneUgyn-.js","./woody-blooms-DxqqG4Qz.js","./bouquet-WnqU6x7E.js","./flower-parts-tN4KvWF7.js","./orchard-CPlZq4D1.js","./waterlily-BCHzPbZ3.js","./fragrant-Dg0NIeXz.js","./meadow-DdNaa9vG.js","./indoor-DstvJBBR.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,t as n}from"./index-7DANiMCU.js";import{J as r,z as i}from"./three-core-CMZwUKQK.js";import{_ as a,a as o,c as s,d as c,g as l,h as u,i as d,m as f,p,r as m,s as h,t as g,u as _}from"./geometry-B-_O14v9.js";function v(e,t,n=!1){let r=new g,i=f(1094),o=c(n?0xddbc86:8804921);function s(e,t,n,a,c){let l=e.clone().add(p(t,n,-i(.31,.89)*n)),u=e.clone().lerp(l,.55).add(p(t+1.2,i(-.33,.25)*n,-.12*n)),d=h(e,u,l,7);for(let e=1;e<d.length-1;e++)d[e].y+=i(-.04,.04)*n;if(r.tube(d,e=>a*(1-.89*e),o,m.Bark,6,t),c>0)for(let e=0;e<3;e++)s(d[3+2*e],t+i(-1.1,1.1),n*i(.46,.68),a*.44,c-1)}if(n)for(let n=-2;n<2;n++){let i=e.clone().add(a(n*t,0,0)),c=i.clone().add(a(t,0,0));r.tube(h(i,i.clone().lerp(c,.5).add(a(0,-.16,0)),c,16),e=>t*(.074+.116*Math.sin(Math.PI*e)**.54),o,m.Stem,15);for(let e=0;e<7;e++)s(i,e*2.41,t*.43,t*.015,1)}else for(let n=0;n<9;n++)s(e,n*2.41,t*i(.51,.97),t*.086,3);return r.finish()}function y(e,t){let n=new g,r=f(178),i=c(0xf3d6a0);for(let o of e){let e=o.clone().add(a(0,-.23,0));if(t)for(let t=0;t<23;t++){let r=t*2.4,o=.24*Math.sqrt(t/23),s=p(r,.68,1).normalize();n.oval(e.clone().add(p(r,o,.15)),a(.103,.235,.083),i,m.Receptacle,11,s,t)}else n.oval(e,a(.245,.307,.245),c(0xb26a38),m.Receptacle,21),n.oval(e.clone().add(a(0,.193,0)),a(.126,.193,.126),i,m.Receptacle,15);for(let a=0;a<32;a++){let o=a*2.4,s=e.clone().add(p(o,r(.02,.12),t?.05:-.225)),c=h(s,s.clone().add(p(o,.42,-.34)),s.clone().add(p(o,r(.2,.85),r(-1.3,-.7))),10);for(let e of c.slice(1))e.x+=r(-.032,.032);n.tube(c,e=>.017-.014*e,i,m.Stem,5,a)}}return n.finish()}function b(e){let t=new g,n=f(233);for(let r=0;r<15;r++){let i=r*2.4,o=e.clone().add(p(i,n(.54,1.9),n(-1.68,-.35))),s=h(e,e.clone().add(p(i,1.55,.37)),o,18);for(let[e,t]of s.entries())t.y+=.074*Math.sin(1.04*e)*e/18;t.tube(s,e=>.069-.035*e,c(0xb8c9b0),m.Stem,9,r),t.oval(s[18],a(.037,.094,.037),c(7777362),m.Stem,9,o.clone().sub(s[17]).normalize())}return t.finish()}function x(e){let t=new g,n=f(368),r=c(0xc59960);for(let i of e){let e=h(i,i.clone().add(a(-.24,-1.2,.16)),i.clone().add(a(n(-.43,.39),-3.16,n(-.37,.28))),19);t.tube(e,e=>.136*(1-e)**1.36+.011,r,m.Bark,12);for(let i=0;i<34;i++){let a=2.4*i,o=e[1+Math.floor(i*.48)],s=n(.7,1.48)*(1-i/45),c=h(o,o.clone().add(p(a,.54*s,-.12)),o.clone().add(p(a+.18,s,-n(.44,.95))),8);t.tube(c,e=>.024-.02*e,r,m.Bark,5);for(let e of[3,5,7]){let n=c[e],i=n.clone().add(p(a+Math.sin(e)*.84,.27,-.36));t.tube([n,i],e=>.007-.005*e,r,m.Bark,4)}}}return t.finish()}function S(e,t){let n=new g,r=f(864),i=c(t?0xb27539:0xd1ad75),o=t?14:64;for(let s=0;s<o;s++){let o=2.4*s,c=e.clone().add(p(o,r(.74,2.01),t?r(-3.64,-1.57):r(-1.25,-.41))),l=h(e,e.clone().add(p(o+.45,1.29,-.44)),c,13);for(let e=1;e<l.length;e++)l[e].x+=r(-.053,.053);let u=t?r(.095,.187):r(.013,.029);n.tube(l,e=>u*(.77+.42*Math.sin(4*e)-.39*e*e)+.008,i,m.Bark,t?9:5);for(let e=4;e<14;e+=2){let t=l[e],s=t.clone().add(p(o+r(-1,1),r(.26,.87),-r(.21,.65)));n.tube(h(t,t.clone().lerp(s,.66).add(a(0,.126,0)),s,5),e=>.018-.015*e,i,m.Bark,4)}}return n.finish()}var C=Math.tan(36*Math.PI/360);function w(e){return{...e,point:e.point.clone()}}function T(e,t,n){return{...e,x:n.x,y:n.y,height:e.height*(n.height/t.height)}}function E(e){return e.leaf??t(e.species).featuredLeaf??0}function D(e,t,n){return e.target===`leaf`?t.leaves[0].point.clone():(e.target===`center`?a(0,n.center,0):n.landmarks[e.target].clone()).applyMatrix4(s(t.flowers[0]))}function O(n,r,i,c){let{species:l,view:u,section:d,info:f,photographing:p}=n,m=t(l),h=c<.93,g=r.flowers[n.selected]??r.flowers[0],_=s(g),v=u===`portrait`,y=u===`macro`,b=u===`structure`,x=e(l),S=!!m.compactCup&&!n.variety,w=!y&&m.tilt!==void 0?m.tilt:x&&!n.selected?.5:.83,T=Math.atan2(g.axis.x,g.axis.z),O=Math.asin(g.axis.y),k=0,A={point:a(0,i.center-(v?.075:0),0).applyMatrix4(_),yaw:v?0:T*(m.softYaw&&!n.selected?.32:1)+.12,pitch:v?m.portraitPitch??.2:o(O*w,-1.38,1.38),height:(y?1.52:v?2.91:3.05)*g.size},j=(y?1.08:2.37)*g.size;if(u===`plant`||u===`leaf`||b&&d===`roots`)A=u===`plant`?r.whole:u===`leaf`?r.leaves[E(n)]??r.leaves[0]:r.rootView,u===`leaf`&&m.leafPose&&E(n)===m.leafPose.index&&(A={...A,yaw:m.leafPose.yaw,pitch:m.leafPose.pitch}),j=A.height*(u===`plant`?1.15:1.06);else if(b){let e=d===`spread`,t=d===`petal`,r=i.tips[n.petal-1]??i.tip,s=t?r.clone().multiplyScalar(m.singlePetalOffset??.81):a(0,e?.13:i.center,0);A.height=(e?6.16:t?2.25:1.89)*g.size,A.pitch=o(O+(t?.17:e?-.65:.22),-1.38,1.38),A.yaw=T+(t?Math.atan2(r.x,r.z)*.54:.07),t&&m.singlePetalHeight!==void 0&&(A.height=m.singlePetalHeight*g.size),m.spathe&&!e&&(t?s.set(0,.081,-.081):s.set(n.variety?.08:.25,.454,-.163),A.yaw=T-.144,A.height=(t?2.617:1.611)*g.size),A.point=s.applyMatrix4(_),j=A.height*(e?.97:.92)}else k=-.15*g.size;S&&(v||u===`flower`)&&(A.height=2.4*g.size,j=2.08*g.size);let M=.5,N=.47;if(v&&(M=h?.5:.611,N=h?.399:.446,m.portrait&&(A.height=m.portrait.height*g.size,j=m.portrait.fit*g.size),h?A.height=Math.max(A.height,(S?3.18:3.68)*g.size):c<1.22&&(A.height*=1.11)),n.tour){let e=n.tour,t=n.wilt!==void 0,o=c>=(t?1.1:1.45);if(M=o?t&&c<1.45?.27:.32:.5,N=o?.5:h?.37:.36,!o&&t&&(N=.335),t&&l===`orchid`)M=o?.27:.5,A={point:a(-.72,-.9,-1.72),yaw:0,pitch:.07,height:o?6.5:9},j=o?19.4:11;else if(e.view===`leaf`)A={...r.leaves[0]},j=A.height*(o?1.55:.92);else if(e.view===`plant`)A={...r.whole,height:r.whole.height*(o?1.18:1.5)},j=r.whole.height*(o?1.68:1.1),t&&!o&&(A.height=r.whole.height*1.94,j=r.whole.height*.84);else if(e.cluster)A={point:a(.12,.35,-.42),height:o?4.7:5.6,yaw:.08,pitch:.21},j=o?7:4.65;else{let n=e.view===`macro`,a=e.height??(n?1.38:3.2),s=t&&l===`sunflower`?.1:Math.min(O,1.48)-(t?.6:0),c=t&&l===`tulip`?-.27:T;A={point:D(e,r,i),yaw:c,pitch:s+(e.pitchOffset??0),height:a*(o?1:1.14)},j=n?a*.83:o?4.35:2.55}k=0}f&&(h?(N=.25,A.height=Math.max(7.8*g.size,A.height)):M=.317),b&&(N=h?.43:.45),p&&(M=.5,N=.47);let P=Math.max(A.height,j/c),F=A.pitch;if(n.tour&&n.wilt!==void 0&&F<0){let e=P*.5/C,t=Math.asin(o((r.ground+.6-A.point.y)/e,-1,1));F=Math.max(F,t)}return{...A,point:A.point.clone(),height:P,pitch:F,x:M,y:N,focus:k}}function k(e,t,n){let r=Math.atan2(Math.sin(t.yaw-e.yaw),Math.cos(t.yaw-e.yaw));return{point:e.point.clone().lerp(t.point,n),height:_(e.height,t.height,n),pitch:_(e.pitch,t.pitch,n),yaw:e.yaw+r*n,x:_(e.x,t.x,n),y:_(e.y,t.y,n),focus:_(e.focus,t.focus,n)}}var A=class{camera=new r(36,1,.027,220);pose;move;touched=!1;drift=0;distance=0;aim(e,t,n=!1){this.touched=n,!this.pose||!t?(this.pose=e,this.move=void 0,this.drift=0):this.move={from:this.pose,to:e,start:performance.now()}}stop(){this.pose&&(this.pose.yaw+=this.drift),this.drift=0,this.move=void 0,this.touched=!0}orbit(e,t){this.pose&&(this.stop(),this.pose.yaw-=e*.006,this.pose.pitch=o(this.pose.pitch+t*.006,-1.552,1.552))}pan(e,t,n){if(!this.pose)return;this.stop();let r=this.pose.height/n;this.pose.point.addScaledVector(a(1,0,0).applyQuaternion(this.camera.quaternion),-e*r).addScaledVector(a(0,1,0).applyQuaternion(this.camera.quaternion),t*r)}zoom(e){this.pose&&(this.stop(),this.pose.height=o(this.pose.height*e,.48,110))}update(e,t,n,r,i){if(this.move){let{from:e,to:t,start:r}=this.move,i=(n-r)/890;this.pose=k(e,t,u(i)),i>=1&&(this.move=void 0)}let{x:a,y:s,point:c,yaw:l,pitch:d,height:f}=this.pose;this.distance=f*.5/C,this.drift=i&&!this.touched?.06*Math.sin(r*.156):0;let m=p(l+this.drift,Math.cos(d),Math.sin(d));this.camera.position.copy(c).addScaledVector(m,this.distance),this.camera.lookAt(c),this.camera.near=o(this.distance*.015,.012,1),this.camera.far=Math.max(220,this.distance*3.1),this.camera.setViewOffset(e,t,e*(.5-a),t*(.5-s),e,t),this.camera.updateMatrixWorld()}get animating(){return!!this.move}get idle(){return!this.touched}},{sin:j,cos:M,abs:N,PI:P}=Math;function F(e,t,n){if(t<=.62)return 0;let r=u((t-.62)/.38),i=e-.43*j(n);return r*(1-e*e)*(.54*j(11*e+n)+.22*j(19*e-2*n)-1.35*Math.exp(-12*i*i))}var I=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=e+n,l=a*a,d=Math.min(1,o*(1-.265*l**3-.079*l+.028*a*j(c))),f=u((d-.66)/.34),m=u(s*(1.27-.24*t)),h=j(d*P),g=.5*j(5*a+n)+.26*j(10*a+c)+.14*M(16*a+3*n)+.05*j(28*a+e)+.025*j(51*a+c),v=g*(.13+.87*f)*(1-t*.6),y=(1-t)**1.08,b=(.006+.984*y)*i,x=((.022+.08*y)*(1-d)+b*(.73*(1-(1-d)**2.34)+.24*f+.03*d+h*(.3*t**1.4-.035*y)))*(1+((.128+.24*t)*a+.042*j(a*3+n)-.059*l)*d+.078*v)+.069*d*h,S=(.54+t*.39-.087*t**4)*(1-(1-d)**(1.03+.32*y)),C=(.114*y**1.7+.089*y)*f**1.6,w=u(s*2-1),T=w>0&&t<.19?.033*w*u(1-t/.19)*F(a,o,n):0,E=S-C+T+(-.054*a+.028*l+.081*v+.033*j(c))*d,D=e+a*((.89+.51*t)*r*(.72+.28*j(o*2.1))*(1-.11*w*f))+(.38+.58*t)*d+.054*g*d,O=(.28-.155*t)*(.24*(1-d)+j(P*d*.96)**.73);return p(D,_(O,x,m),_(d*(.86-.1*t),E,m))},L=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=o*(1-(.043+t*.07)*a*a),l=u(s*(1.28-.25*t)),d=(1.602-t*.79+.048*M(n))*l,f=j(P*c)**.84,m=(.12-t*.06)*(1-c)+i*c*j(d)+f*(.32-.29*l)*(1-.32*t),h=c*i*M(d)+.16*l*j(P*c*.88),g=r*(.36-.104*t)*(.017+j(P*c**.86)**.67),_=(.095*a*a+.028*a+.007*j(8*a+n))*f;return p(e,m-_*M(d),h+_*j(d)).add(p(e+P*.5,g*a+.025*c*j(n)))},R=({angle:e,phase:t,width:n,length:r},i,a,o)=>{let s=a*(1-.25*i**4-.084*i*i+.026*i*j(t));if(o===0){let t=a*(.986-.09*i*i),r=.3*j(P*t)**.78*(1+.09*i);return p(e+.2*t+.84*i*n,r,.91*t)}let c=u(o*1.18),l=.025*j(8*i+t)+.014*j(17*i+e),d=.18*j(P*s)+.22*s+.085*i*s+.16*i*i*s,f=F(i,a,t),m=_(.31*j(P*s),.07+r*(.89*s+.04*l)+.016*f,c),h=_(.91*s,d-.17*s**6+l*s**2+.054*f,c),g=_(.23,.584,c)*n*j(P*s**1.19*.83)**.8;return p(e+.2*s,m,h).add(p(e+1.68,i*g))},z=({angle:e,layer:t,phase:n,width:r,length:i},a,o,s)=>{let c=a-.026*j(n),l=(.118+.021*M(n)-.026*t)*Math.exp(-c*c*43),d=o*(1-.31*a**4-.072*a**2+.04*a*j(n))-l*o**5,f=u(s*(1.16-.16*t)),m=(1.48+.13*j(n)-.72*t)*f,h=j(P*d),g=.13*a*a+.05*a*j(e)+.044*j(a*5+n)*d**3,_=d*i*j(m)+.31*(1-f)*h-.75*g*d*M(m),v=d*i*M(m)+(g+.05)*d*j(m)+.04*h,y=r*(.535-.24*t)*(.035+j(P*d**1.34*.9)**.68),b=p(e,_,v).add(p(e+P*.5,a*y+d*.034*j(n)));if(f===1)return b;let x=o*(.992-.15*a**4-.035*a*a+.009*a*j(n)),S=(.29-.13*t)*(.15*(1-x)+j(P*x)**.72)*(1+.08*a);return p(e+.9*a*r+.37*x,S,(.83-.09*t)*x).lerp(b,1-(1-f)**2)};function B(e,t){return e===`rose`&&!t?{shape:I,rings:[5,6,6,5,5,4,3],center:.44,colors:[0xa3052d,0xff6782,0xffb8b4]}:e===`rose`?{shape:R,rings:[5],center:.22,colors:[0xfab530,0xffae57,0xfb4264]}:e===`lotus`&&!t?{shape:L,rings:[5,6,5,3],center:.33,colors:[0xffe487,0xffeedf,0xf45f99]}:e===`lotus`?{shape:L,rings:[6,6,5,5,4],center:.33,colors:[0xf4ed82,0xfffcef,0xfffbe8]}:t?{shape:z,rings:[6,6,6,5,4],center:.27,colors:[0xb62254,0xf67da5,0xffc3d9]}:{shape:z,rings:[5],center:.18,colors:[0xd53764,0xffd7df,0xfff5f1]}}function ee(e,t,n){let r=t===`lotus`,i=c(t===`cherry`?0xb04751:6982968),o=r?4:5;for(let a=0;a<o;a++){let s=a*d/o,l=(e,n,i)=>{let a=e*2-1,o=t===`cherry`?.078+.29*j(P*n*.65):(r?.5:.4)*(.22*(1-n)+j(P*n)**.81),c=r?1.14:t===`cherry`?.47:.98,l=r?.62:t===`rose`?.64:.34,u=.02*j(n*9+s),d=.05+l*n+u,f=t===`cherry`?.99:.63*i+.36;return p(s+a*(.791-.781*(n*f)**(1.3+.48*j(s))+.042*j(n*26)),_(o,d,i),_(-.05+n*c,-.058-n*.12+.14*j(P*n)+u+n*n*.19*j(s),i))};e.grid(n?8:3,n?19:5,m.Sepal,a,-2,(e,t)=>({p:l(e,t,1),bud:l(e,t,0),half:l(e,t,.85),tint:i.clone().lerp(c(7225125),u((t-.72)*3)),offset:p(s,.42,-.54),occlusion:.52+.44*t}))}e.oval(a(0,-.11,0),a(.128,.15,.128),i,m.Receptacle,n?16:7,l,0,-2,()=>({offset:a(0,-.54,0)}))}var V=.35;function H(e){let t=1+u(e.y/V);return a(e.x*t,e.y*1.38,e.z*t)}function U(e,t,n,r,i,o,s){let f=[a()];for(let e of[6,12])for(let t=0;t<e;t++)f.push(p(d*(t+(e===6?.5:0))/e,n*e/15));let h=e=>t+.037*(1-e**4),g=c(0xbd720e);e.grid(s,o?20:10,m.Receptacle,1,-3,(e,t)=>{let a=p(e*d,t*n),s=1/0;for(let e of f)s=Math.min(s,a.distanceToSquared(e));let c=1-u(s/.027**2);return a.y=h(t)-.012*c,{p:a,tint:r.clone().lerp(g,.65*c),offset:i,fruit:o?H(a):void 0}});for(let[t,r]of f.entries()){r.y=h(r.length()/n)-.007;let s=H(r);s.y-=.003,e.oval(r,a(.012,.009,.012),c(0xaeb634),m.Pollen,o?8:5,l,t,-3,e=>({offset:i,fruit:o?e.clone().sub(r).multiply(a(3,2.8,3)).add(s):void 0}))}}function W(e,t,n,r){let i,o=f(522),s=t===`lotus`,g=r===`close`,_=s?V:n?.19:.27,v=s?_:_*.34,y=r===`far`?0:(g?1:.39)*(s?154:t===`rose`?85:33),b=a(0,.33,0),x=s?.19:n?.038:.042,S=()=>({offset:b}),C=c(0xffb21c),w=c(0xffefa6),T=c(s?0xffdf52:0xced45a),E=s&&r!==`far`,D=E?g?48:24:g?32:9;if(e.tube([a(),a(0,v*.74,0),a(0,v,0)],e=>x*(.49+.51*e),T,m.Receptacle,D,1,-3,s&&g?e=>({offset:b,fruit:H(e)}):S),E?U(e,_,x,T,b,g,D):e.oval(a(0,v,0),a(x,.036,x),T,m.Receptacle,g?32:8,l,1,-3,S),!s&&r!==`far`){let n=t===`cherry`?1:13;for(let t=0;t<n;t++){let r=.012*Math.sqrt(t),i=p(t*2.4,r*.66,v-.012),o=p(t*2.4+.14,r,_+.065+.02*M(t*1.44)),s=n===1?.013:.006,u=i.clone().lerp(o,.6).add(a(.012,0,.006));e.tube(h(i,u,o,6),s,c(0xe1ea94),m.Filament,6,t,-3,S),e.oval(o,a(s*1.89,s*1.16,s*1.68),c(0xcacc69),m.Pollen,9,l,t,-3,S)}}for(let t=0;t<y;t++){let r=t*2.39996+o(-.04,.04),c=o(),f=p(r,x*(s?.4:.66),.03),v=x+(n?.048:.21)*(.21+.8*c),y=p(r+o(-.1,.1),v,_+o(.009,n?.081:.16)-.11*c);s&&t===0&&(i=y);let b=s?p(r+.045*j(t),v*.96,y.y*(.52+.09*c)):p(r,v*.75,y.y*.84),S=p(r,.21,.22),T=o(.004,.009)*(g?1:1.55),E=e=>{let t=s?u((e.y-.04)/.28)*c*.65:1,n=1-.62*t,r=1-.38*t;return{bud:a(e.x*n,e.y,e.z*n),half:a(e.x*r,e.y,e.z*r),offset:S}};e.tube(h(f,b,y,g?5:2),s?e=>T*(1.22-.45*e):T,w,m.Filament,g?5:3,c,-1,E);let D=C.clone().lerp(w,o(0,.61));if(e.oval(y,a(.013,s?.038:.025,.014),D,m.Pollen,g?7:4,y.clone().sub(b).normalize(),c,-1,E),g)for(let t=0;t<3;t++){let n=y.clone().add(p(o(0,d),.011,o(-.014,.014)));e.oval(n,a(.005,.004,.005),C,m.Pollen,4,l,t,-1,E)}}return i}function G(e,t,n){let{shape:r,rings:i,center:o,colors:s}=B(e,t),[h,_,v]=s.map(c),y=i.reduce((e,t)=>e+t,0),b=n===`close`,x=n===`far`,S=e===`lotus`,C=new g(!0),w=f(88+t),T=f(527+t),E=e===`cherry`&&x,D=E?4:b?40:x?5:14,O=E?2:b?30:x?4:12,k=0,A=[],j,M;i.forEach((e,t)=>{for(let n=0;n<e;n++,k++){let o=y===5?0:(t+.78*n/e)/(i.length-.3),s=n/e*d+2.41*t-.95+w(-.09,.09),c={angle:s,layer:o,phase:w(0,d),width:w(.96,1.055),length:w(.955,1.065)*(r===I?1:1-.21*o)},f=k+1,g=w(),M=p(s,1.07-.43*o,.34-o*.53),P=o*.32+g*.045,F=_.clone().lerp(v,w(0,.17));if(E&&t!==0&&t!==i.length-1||x&&t>0&&t%2&&t<i.length-1)continue;let L=(e,t,n)=>{let i=e*2-1;return r(c,i,t,n)};if(C.grid(D,O,m.Petal,g,f,(e,t)=>{let n=e*2-1,i=h.clone().lerp(F,u(t*(S?3.25:1.7))).lerp(v,u((t+.18*N(n)-(S?.62:.42))*1.42)*(1-o*.48));r===I&&i.lerp(h,o*o*.28);let a=(.21+.79*u(t*1.15))*(1-o*(r===I?.32:.05));return{p:L(e,t,1),half:L(e,t,.5),bud:L(e,t,0),tint:i,offset:M,occlusion:a,phase:P}}),k===0&&(j=L(.5,1,1)),A.push(L(.5,.71,1)),b&&k<16)for(let e=0;e<(k%3==0?10:4);e++){let e=T(.135,.865),t=T(.52,.962),n=L(e,t,1),r=.003+(S?.036:.028)*T()**4.5,i=L(e,t,0),o=L(e,t,.5);C.oval(n,a(r,r,r),F.clone().lerp(v,t*.54),m.Drop,r>.012?14:7,l,g,f,e=>({bud:e.clone().sub(n).add(i),half:e.clone().sub(n).add(o),offset:M,phase:P}))}}}),E?(C.oval(a(0,-.052,0),a(.18,.19,.18),c(0xb6515a),m.Sepal,4,l,0,-2),C.oval(a(0,.16,0),a(.117,.16,.117),c(0xfabd56),m.Pollen,4,l,0,-1)):(ee(C,e,b),M=W(C,e,!S&&y>8,n));let P=A[0],F={detail:M??j??P,heart:a(0,S?.387:e===`rose`?t?.3:.66:y===5?.32:.24,0)};return{shape:C.finish(),petals:y,center:o,tip:P,tips:A,landmarks:F,labels:[{name:`花瓣`,point:P.clone().add(p(-.95,1.07,.34))},{name:`雄蕊`,point:a(S?.46:.287,y>8&&!S?.432:.57,.08)},{name:S?`花托`:`雌蕊`,point:a(0,S?.71:y>8?.59:.675,0)},{name:`花萼`,point:a(-.04,-.68,.16)}]}}var{sin:K,cos:q,PI:J}=Math,Y=(e,t,n=.12,r=0)=>({point:e,height:t,pitch:n,yaw:r}),X=(e,t,n=1,r=1,i=0)=>({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:0});function Z(e,t,n,r,i,o,s,u=!1){let d=-1-t.length,f=r.length(),p=r.clone().normalize(),h=a(.14*K(o),.89,.48+.4*q(o)).cross(p).normalize(),g=p.clone().cross(h),_=c(u?9009202:2511406).lerp(c(u?0xbbee68:6723383),.41+.34*K(o*55)),v=(e,t)=>{let a=s&&Math.abs(e)>.95?t*19%1*.11:0,c=i*(.005+K(J*t**.82)**.85)*(1-a),l=.042*K(12*t+o)+.014*K(t*46),u=c*(.16*Math.abs(e)-e*e*.21+e*l+e*(t-.5)*.53);return n.clone().addScaledVector(r,t).addScaledVector(h,c*e).addScaledVector(g,f*(.111*K(t*J)-.13*t*t)+u)},y=u?n:void 0;if(e.grid(s?10:4,s?58:9,m.Leaf,o,d,(e,t)=>({p:v(e*2-1,t),tint:_,offset:y,occlusion:.68+.32*t})),s){let t=Array.from({length:15},(e,t)=>v(0,t/14));e.tube(t,e=>(.013-e*.012)*f,c(9349709),m.Stem,5,o,d,()=>({offset:y}));for(let t=0;t<5;t++){let n=.18+t*.145,r=(t%2?1:-1)*(.3+.13*q(o*32+t)),i=f*(.003+.015*K(t+o)**6);e.oval(v(r,n),a(i,i,i),_,m.Drop,12,l,o,d,()=>({offset:y}))}}t.push(Y(v(0,.52),f*1.41,u?.93:.84,p.x*.56))}function te(){let e=new g,t=f(397),n=[],r=[X(a(),a(-.29,.69,.73)),X(a(1.29,-.39,-.71),a(.38,1,.01),.73,.17,2),X(a(-2.34,-.92,-3.2),a(-.37,.85,.53),.79,.75),X(a(2.2,-1.38,-2.25),a(.3,.67,.4),.86,.92,1.4),X(a(-.45,-1.66,-2.33),a(-.3,1,-.5),.94,.39,1.9)],i=a(.75,-7.82,-1.82);for(let e=0;e<16;e++){let n=e*2.4,a=i.clone().add(p(n,t(2.1,4.5),t(2.86,5.75)));a.z>-.4&&(a.y-=.7),r.push(X(a,p(n,.82,1),t(.53,.88),t(.08,1),n))}let o=c(6586419);function s(r,i,a,s){let c=r.clone().addScaledVector(i,a*.65),u=i.clone().cross(l).normalize(),d=t(0,16);e.tube([r,c],e=>(.016-.008*e)*a,o,m.Stem,6),Z(e,n,c,i.clone().multiplyScalar(a*.87),a*.254,d,s);for(let t of[-1,1]){let o=r.clone().lerp(c,.48+t*.04);Z(e,n,o,i.clone().multiplyScalar(a*.47).addScaledVector(u,a*.52*t),a*.184,d+t*.84,s)}}return r.forEach(({base:n,axis:r},l)=>{let u=n.clone().add(a(t(-.37,.4),-t(1.3,2),-t(.3,1.07)));l===0&&u.set(.38,-2.3,-.29);let d=n.clone().addScaledVector(r,-.109),f=h(i,u,d,18);f[17]=d.clone().addScaledVector(r,-.14),e.tube(f,e=>.038+(.046+.008*K(l))*(1-e),o,m.Stem,10,l),l===0&&(s(f[16],a(-.97,.152,-.198),1.27,!0),s(f[15],a(.94,.296,.012),1.18,!0),s(f[14],a(-.52,.04,.84),1.43,!0));for(let n=0;n<6;n++){let r=2.41*n+l,i=f[5+2*n-(l===0?3:0)];s(i,p(r,.92,t(.08,.6)),t(.58,1.04),l<2&&n>=4);let o=i.clone().add(p(r+2.8,.103,-.052));e.tube([i,i.clone().lerp(o,.6).add(a(0,.032,0)),o],e=>.043*(1.01-e),c(0x9c5835),m.Stem,6)}}),{stems:e.finish(),roots:v(i,2.37),flowers:r,leaves:n,ground:i.y,whole:Y(a(.5,-3.56,-1.73),11.6),rootView:Y(i.clone().add(a(0,-1.05,0)),7.9)}}function ne(){let e=new g,t=f(44),n=[],r=[X(a(),a(-.14,.98,.13)),X(a(1.66,-.44,-1.6),a(.17,1,.1),.75,.13,1.1),X(a(-2.81,-.36,-2.64),a(-.24,1,-.1),.86,.83,2.3),X(a(3.41,-.69,-3.66),a(.1,1,-.26),.82,.64,2),X(a(.7,-1.21,-4.09),a(-.05,1,-.2),.85,.98,.5)],i=-3.82,s=a(0,-4.66,-.7);function u(n,r){let i=a(o(Math.round(n.x/1.38),-2,2)*1.38,s.y,s.z),l=n.clone().add(a(t(-.46,.34),-(n.y-s.y)*.79,t(-.2,.21)));e.tube(h(i,l,n,15),r,c(7771463),m.Stem,10)}r.forEach(e=>u(e.base,.036));let _=a(-1.63,-.71,.08);u(_,.033);let y=c(9742397);e.tube([_,_.clone().add(a(0,.38,0))],e=>.04+e**.62*.27,y,m.Receptacle,24),e.oval(_.clone().add(a(0,.38,0)),a(.311,.029,.311),y,m.Receptacle,26);for(let t=0;t<20;t++){let n=_.clone().add(p(t*2.4,Math.sqrt(t)*.057,.404));e.oval(n,a(.041,.019,.041),c(4808227),m.Pollen,8)}for(let r=0;r<18;r++){let o=2.4*r,s=t(1.21,1.92),f=p(o,t(2.3,5.1),r%3==0?-3.774:t(-3.31,-1.51));f.z-=1.34,r===0&&f.set(-1.55,-1.55,.22),r===1&&f.set(1.56,-1.44,.4),r===2&&f.set(-.46,-1.26,-2.69),u(f,.033);let h=f.y<-3.71?0:t(-.43,.51),g=c(1791298).lerp(c(9353800),t(0,.85));function _(e,t){let n=e*d,a=.65*K(4*n+o)+.32*q(7*n+r)+.13*K(13*n),c=s*t*(1+.043*a+.006*K(19*n)),l=.09*a*t**3+.007*q(n*22)*t;return p(n,c,Math.max(i-f.y,(.19*t**.54+l+h*t*K(n))*s)).add(f)}if(e.grid(r<3?136:82,r<3?15:7,m.Pad,r,-1-r,(e,t)=>({p:_(e,t),tint:g,occlusion:.55+.45*t})),r<5)for(let n=0;n<15;n++){let n=_(t(),t(.11,.92)),i=t(.01,.061);e.oval(n,a(i,i,i),g,m.Drop,15,l,r,-1-r)}n.push(Y(f,s*2.74,1.08,.54))}return{stems:e.finish(),flowers:r,leaves:n,ground:i,roots:v(s,1.38,!0),whole:Y(a(0,-1.65,-1.26),10.8,.33),rootView:Y(s,7.32,.22)}}function re(){let e=f(725),t=new g,n=[],r=a(4.1,-30,-16.2),i=a(2.1,-17.4,-15.5),s=c(5715753),l=c(9196091),u=c(0xa35b47),d=[],y=h(r,a(5.87,-21.5,-17.7),i,16);t.tube(y,e=>1.28-.69*e+.28*Math.exp(-e*11)+.084*q(11*e),s,m.Bark,26);for(let e=0;e<7;e++){let n=e*2.39,i=r.clone().add(p(n,2.9+.52*K(n),-.19)),a=r.clone().add(p(n+.12,.91,.35));t.tube(h(y[3],a,i,7),e=>.7-.49*e,s,m.Bark,8,e)}function b(e,n){d.push(n);let r=n.base,i=r.clone().addScaledVector(n.axis,-.52*n.size);i.y+=n.size*(.18+.08*K(n.spin));let a=d.length<8;t.tube(h(e,i,r,a?6:2),e=>n.size*(.023+.012*e**3),u,m.Stem,a?8:4)}let x=a(.38,.43,-1.06),S=h(i,a(8.8,-3.2,-8.42),x,28);t.tube(S,e=>_(.76,.091,e),s,m.Bark,14),b(x,X(a(),a(-.08,.45,1))),b(x,X(a(-1.17,.58,-.73),a(-.68,.38,.62),.76,.93,1)),b(x,X(a(.97,.89,-.82),a(.31,.87,.32),.68,.62,2)),b(x,X(a(.11,1.25,-1.41),a(-.21,1,.12),.71,.18)),b(S[26],X(a(1.21,-.52,-.31),a(.28,-.58,.84),.8,1,.28)),b(S[26],X(a(1.75,-.02,-.79),a(.66,.31,.41),.68,.29)),Z(t,n,S[26],a(1.77,-.33,.32),.49,.48,!0,!0);let C=[],w=d.map(({base:e,axis:t,size:n})=>({center:e.clone().addScaledVector(t,.28*n),size:n})),T=[];function E(e,t,n){T.push({base:e,axis:p(n,.65,1).normalize(),size:t,spin:n,openness:1,id:T.length})}E(x,.79,.4),E(S[26],.75,2.1);function D(t,n,r){E(t,n,r);let i=e(2.1,4.2);for(let a=0;a<i;a++){let i=r+a*2.39,o=p(i,1,e(-.94,.74)).normalize(),s=t.clone().addScaledVector(o,n*e(.86,1.24)),c=X(s,o,n*e(.68,1.1),e()<.16?.24:e(.72,1),i),l=s.clone().addScaledVector(o,.28*c.size);w.some(e=>e.center.distanceToSquared(l)<(.59*(e.size+c.size))**2)||(c.openness>.5&&(c.openness=.72*c.openness+.28*(.81+.19*K(r+t.y))),w.push({center:l,size:c.size}),b(t,c))}e()<.28&&C.push({at:t,size:n,angle:r})}function O(n,r){for(let i=0;i<7;i++){let a=n[Math.floor((n.length-1)*(.26+.12*i))],o=r+2.4*i,c=a.clone().add(p(o,e(2.6,5.8),e(-.62,5.92))),u=h(a,a.clone().lerp(c,.48).add(p(o+1.21,.83,.44)),c,7);t.tube(u,e=>_(.22,.043,e),l,m.Bark,7);for(let n=0;n<5;n++){let r=u[2+n],i=r.clone().add(p(o+n*2.32,e(.98,2.8),e(-1,2.02)));t.tube([r,i],e=>.07-e*.041,s,m.Bark,5),D(i,e(.32,.63),o+n),e()<.86&&D(r.clone().lerp(i,e(.32,.62)),e(.26,.57),o+n+.94)}D(c,.51,o)}}for(let n=0;n<12;n++){let r=2.4*n+.57,a=y[Math.min(16,8+Math.round(n*.81))],o=17-n*1.13+e(-1.38,1.38),c=i.clone().add(p(r,o,e(3.5,7)+n*1.12));c.z=Math.min(c.z,-6.22);let l=a.clone().add(p(r+.26,o*.38,e(4.1,9.34))),u=h(a,l,c,15);for(let e=1;e<15;e++)u[e].add(p(r+1.45,.43*K(e*.69+n),.28*q(e*.9+n)));t.tube(u,e=>_(.57,.082,e),s,m.Bark,12,r),O(u,r)}O(S.slice(0,22),.75);let k=a();for(let{at:e,size:r,angle:i}of C){let a=w.filter(t=>t.center.distanceToSquared(e)<(2.6*r+t.size)**2),s,c=.46;for(let t=0;t<10;t++){let n=p(i+1.2+t*2.4,r*1.92,r*(.48+.85*K(t*1.7))),l=n.lengthSq(),u=1/0;for(let t of a){k.copy(t.center).sub(e);let i=o(k.dot(n)/l),a=r*(.05+.54*K(i*J)+.23*i*i);if((u=Math.min(u,(k.addScaledVector(n,-i).length()-a)/t.size))<=c)break}if(u>c&&(s=n,c=u),c>.85)break}s&&Z(t,n,e,s,r*.53,i,!1,!0)}return{springFoliage:function(){let e=new g;for(let t=0;t<5;t++){let n=p(t*2.4,2.2+.45*K(t*7),.2+.46*t);Z(e,[],a(),n,.68,t*1.81,!1,!0)}return{geo:e.finish(),items:T}},stems:t.finish(),flowers:d,leaves:n,ground:r.y,roots:v(r,7.23),whole:Y(a(2.6,-11.2,-14.2),49.4,.036),rootView:Y(r.clone().add(a(0,-2.6,0)),21)}}function ie(e){let t=e===`rose`?te():e===`lotus`?ne():re();return t.flowers.forEach((e,t)=>{e.id=t}),t}var Q=new Map,$=new Map;for(let e of[`rose`,`lotus`,`cherry`])Q.set(e,{bloom:(t,n)=>G(e,t,n),plant:()=>ie(e)});function ae(e){return Q.get(e)}async function oe(e){switch(e){case`sunflower`:case`chrysanthemum`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./composite-DBmyHkXP.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),n(()=>import(`./shoots-x0UDn2GE.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`tulip`:case`lily`:case`orchid`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./monocots-DneUgyn-.js`),__vite__mapDeps([5,1,2,3]),import.meta.url),n(()=>import(`./shoots-x0UDn2GE.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`hydrangea`:case`plum`:case`peony`:case`camellia`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./woody-blooms-DxqqG4Qz.js`),__vite__mapDeps([6,1,2,3]),import.meta.url),n(()=>import(`./shoots-x0UDn2GE.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`rugosa`:case`carnation`:case`lisianthus`:case`lactiflora`:{let t=await n(()=>import(`./bouquet-WnqU6x7E.js`),__vite__mapDeps([7,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:()=>t.bouquet(e)}}case`peach`:case`magnolia`:case`crabapple`:{let t=await n(()=>import(`./orchard-CPlZq4D1.js`),__vite__mapDeps([9,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:n=>t.orchard(e,n)}}case`waterlily`:{let e=await n(()=>import(`./waterlily-BCHzPbZ3.js`),__vite__mapDeps([10,1,2,3,8,4]),import.meta.url);return{bloom:e.waterlily,plant:e.pool}}case`jasmine`:case`gardenia`:case`osmanthus`:case`lilac`:{let t=await n(()=>import(`./fragrant-Dg0NIeXz.js`),__vite__mapDeps([11,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:n=>t.fragrantPlant(e,n)}}case`daisy`:case`cosmos`:{let t=await n(()=>import(`./meadow-DdNaa9vG.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:t[e],plant:()=>t.flowerBed(e)}}case`rapeseed`:{let e=await n(()=>import(`./meadow-DdNaa9vG.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:e.rapeseed,plant:e.canola}}case`clivia`:{let e=await n(()=>import(`./indoor-DstvJBBR.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.clivia,plant:e.fan}}case`anthurium`:{let e=await n(()=>import(`./indoor-DstvJBBR.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.anthurium,plant:e.spikes}}case`narcissus`:{let e=await n(()=>import(`./indoor-DstvJBBR.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.narcissus,plant:e.daffodils}}default:return Q.get(e)}}function se(e){let t=Q.get(e);if(t)return Promise.resolve(t);let n=$.get(e);return n||(n=oe(e).then(t=>(Q.set(e,t),$.delete(e),t),t=>{throw $.delete(e),t}),$.set(e,n)),n}function ce(){return{mirror:{value:null},reflecting:{value:!1},waterReflection:{value:!1},radiance:{value:null},hasSky:{value:0},roseVenation:{value:!1},colorShift:{value:!1},habitatYaw:{value:0},winter:{value:0},indoor:{value:!1},skyLift:{value:.28},extent:{value:19},spathe:{value:!1},tigerSpots:{value:!1},mottled:{value:!1},sunlight:{value:a()},ambient:{value:a()},sunDir:{value:a()},studio:{value:0},exposure:{value:1},haze:{value:.012},scenery:{value:1},ground:{value:0},origin:{value:a()},pond:{value:!1},clockTime:{value:0},sunflowerNeck:{value:a(0,-.64,-.17)},breeze:{value:1},progress:{value:1},wilt:{value:-1},otherProgress:{value:1},isolate:{value:0},inspection:{value:0},picking:{value:!1},chosenPetal:{value:1},chosen:{value:0},spread:{value:0},peelCount:{value:0},depthAmount:{value:1},rayMatrix:{value:new i},mainVP:{value:new i},shadowVP:{value:new i},shadowUnit:{value:0},shadowRange:{value:0},shadowDepth:{value:null}}}function le(e,t,n){e.roseVenation.value=!!t.roseVenation,e.colorShift.value=t.colorShiftVariety===n,e.spathe.value=!!t.spathe,e.tigerSpots.value=t.tigerSpotsVariety===n,e.mottled.value=t.mottledVariety===n}var ue=`uniform sampler2D radiance;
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
`,de=`attribute vec3 tint;
attribute vec4 form;
attribute vec4 movement;
attribute vec3 life;
#ifdef COROLLA
  attribute vec3 budP;
  attribute vec3 budN;
  attribute vec3 halfP;
  attribute vec3 halfN;
#endif
uniform float clockTime, breeze, ground, progress, otherProgress, chosen, isolate, inspection;
uniform bool colorShift;
// Negative outside a life cycle. Cherry ages across the entire canopy.
uniform float wilt;
#if defined(SUNFLOWER_HEAD) || defined(SUNFLOWER_STEM)
  uniform vec3 sunflowerNeck;
#endif
#if defined(SUNFLOWER_HEAD) || defined(CAPSULE)
  varying float faceWeight;
#endif
#if defined(LOTUS_POD) || defined(SUNFLOWER_HEAD) || defined(CAPSULE)
  attribute vec3 fruitP;
#endif
uniform float spread, peelCount, chosenPetal;
varying float objectId;
varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;

void main() {
  vec3 p = position;
  vec3 n = normal;
  float fallDistance = 0.;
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
    #ifdef CHERRY
      if (wilt >= 0.) {
        // Keep the existing order of early and late blooms, then open every bud.
        float start = .58 * (1. - life.y);
        amount = clamp((progress - start) / (1. - start), 0., 1.);
        exposed = 1.;
      }
    #elif defined(ORCHID)
      if (wilt >= 0.) {
        float start = .70 * life.z;
        amount = smoothstep(start, start + .30, progress);
        exposed = 1.;
      }
    #else
      if (wilt >= 0. && !mainBloom) amount = 1.;
    #endif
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
    #if defined(SUNFLOWER_HEAD) || defined(CAPSULE)
    faceWeight = 0.;
    #endif
    #ifdef SUNFLOWER_HEAD
    bool tube = form.w == float(FLORET_TUBE);
    bool floret = tube || form.w == float(FLORET_STYLE);
    if (wilt >= 0.) {
      // The rays open first. The per-floret delay increases towards the centre.
      if (floret) {
        t = smoothstep(delay, delay + .21, progress);
      } else if (form.w > 0.) {
        t = smoothstep(delay, delay + .49, progress);
      }
    }
    #endif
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
    #ifdef CHERRY
    if (wilt > 0. && form.w < 0.) {
      // Leave the pedicel on the twig as the centre shrivels.
      p *= 1. - .94 * smoothstep(.27, .72, wilt);
    }
    #elif defined(ORCHID)
    if (wilt > 0.) {
      // Deform the entire flower in its local frame, including lip, column
      // and tendrils. The pedicel ends at the fixed local origin.
      float age = smoothstep(.62 * life.z, .62 * life.z + .38, wilt);
      float width = 1. - .65 * age;
      float depth = 1. - .48 * age;
      float height = 1. - .61 * age;
      float droop = age * (.85 * p.y + .48 * p.x * p.x);
      n.z /= height;
      n.x = (n.x - age * .96 * p.x * n.z) / width;
      n.y = (n.y - age * .85 * n.z) / depth;
      p = p * vec3(width, depth, height) + vec3(0., 0., droop);
      pigment = mix(pigment, vec3(.57,.38,.23), age * .85);
    }
    #elif defined(SUNFLOWER_HEAD)
    if (wilt >= 0.) {
      if (floret) {
        float ripe = smoothstep(.52 * delay, .48 + .52 * delay, wilt);
        float ring = t * (1. - smoothstep(delay + .22, delay + .48, progress));
        if (tube) {
          // Inner florets are closed in the ordinary flower pose. Open the
          // five lobes around the axis shared with the tip of the fruit.
          float lip = uv.y * uv.y;
          if (uv.y == 1.) {
            float lobe = cos(31.4159265 * uv.x);
            float flare = t * smoothstep(.24, .58, delay);
            faceWeight = flare;
            p.xz += normalize(position.xz - fruitP.xz) * flare * (.010 + .0038 * lobe);
            p.y += .010 * lobe * flare;
          }
          pigment = mix(pigment, vec3(1.5,1.,.16), ring * lip);
          faceWeight = mix(faceWeight, 1., ripe);
          float stripe = pow(abs(cos(6.2831853 * uv.x)), 10.);
          vec3 hull = mix(vec3(.19,.14,.11), vec3(.65,.54,.39), stripe);
          pigment = mix(pigment, hull * (.63 + .37 * uv.y), ripe);
        }
        p = mix(p, fruitP, ripe);
      } else if (form.w > 0.) {
        // The rays and their droplets fold back towards the bracts.
        float dry = smoothstep(.0, .76, wilt);
        vec2 axis = normalize(movement.xz);
        float r = max(0., dot(position.xz - budP.xz, axis)) * .61;
        // Inverse transpose of compression and downward shear along the ray.
        n.xz += axis * dry * (.70 * dot(n.xz, axis) + .50 * n.y) / (1. - .70 * dry);
        p.xz -= axis * r * .70 * dry;
        p.y -= dry * r * .50;
        pigment = mix(pigment, vec3(.46,.25,.08), dry);
      } else if (form.w == -2.) {
        pigment = mix(pigment, vec3(.46,.38,.14), wilt);
      }
    }
    #elif defined(LOTUS_POD) || defined(CAPSULE)
    if (mainBloom && wilt > 0.) {
      if (form.x == 3. || form.x == 6. || form.x == 5.) {
        // The whole blade (including its dew) tips about its tangential
        // axis. Its layer and seed determine when it releases.
        #ifdef CAPSULE
        // Each tepal and its attached dew use the same layer and release time.
        float release = .055 + .12 * fract(form.z) + movement.y * .66;
        float base = .082;
        pigment = mix(pigment, vec3(.55,.29,.17), smoothstep(.0, .65, wilt) * .7);
        #else
        bool sepal = form.x == 5.;
        float release = sepal ? .24 + .036 * form.z : .02 + .96 * movement.w + .045 * form.z;
        float base = sepal ? .05 : .12 - .06 * clamp(movement.w / .32, 0., 1.);
        #endif
        float fall = clamp((wilt - release) / .26, 0., 1.);
        vec2 outwards = normalize(movement.xz);
        float angle = .46 * smoothstep(0., release, wilt) + fall * (1.6 + .44 * sin(form.z * 8.));
        float c = cos(angle), s = sin(angle);
        // Pivot at the blade base rather than pulling it off the stalk.
        float r = dot(p.xz, outwards) - base;
        p.xz += outwards * ((c - 1.) * r + s * p.y + fall * 1.36);
        p.y = c * p.y - s * r;
        float nr = dot(n.xz, outwards);
        n.xz += outwards * ((c - 1.) * nr + s * n.y);
        n.y = c * n.y - s * nr;
        fallDistance = 5.4 * fall * fall;
      } else if (form.w == -2.) {
        #ifdef LOTUS_POD
        // The rounded calyx base tapers into the stem as the sepals fall.
        float taper = .69 * smoothstep(.24, .70, wilt);
        float t = clamp(1. + p.y / .205, 0., 1.);
        float width = 1. - taper * (1. - t * t);
        n.xz /= width;
        n.y -= 2. * taper * t / .205 * dot(p.xz, n.xz);
        p.xz *= width;
        #endif
      } else if (form.w == -1.) {
        // Anthers and their filaments wither together at the foot of the pod.
        float dry = smoothstep(.14, .53, wilt);
        p *= 1. - .97 * dry;
        pigment = mix(pigment, vec3(.29,.13,.04), dry);
      } else if (form.w == -3.) {
        float grow = smoothstep(.26, 1., wilt);
        #ifdef CAPSULE
        faceWeight = grow;
        vec3 mature = form.x == 7. ? vec3(.53,.68,.19) : vec3(.43,.31,.13);
        pigment = mix(pigment, mature, grow);
        #else
        if (form.x == 4.) {
          pigment = mix(pigment, vec3(.29, .36, .11), grow);
        } else {
          // Account for the wider rim when lighting the sloping sides.
          float width = length(fruitP.xz) / max(length(p.xz), .0001);
          float height = fruitP.y / max(p.y, .0001);
          n.xz /= mix(1., max(1., width), grow);
          n.y /= mix(1., max(1., height), grow);
          pigment = mix(pigment, vec3(.51,.62,.21) * pigment.g, grow);
        }
        #endif
        p = mix(p, fruitP, grow);
      }
    }
    #else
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
  #endif
  #if defined(CHERRY) && !defined(COROLLA)
    if (wilt >= 0. && form.w < 0.) {
      // movement.xyz is the twig joint for leaves and their attached detail.
      float delay = .32 + .34 * fract(life.x * .618 + form.z * .23);
      float growth = smoothstep(delay, delay + .34, wilt);
      p = mix(movement.xyz, p, growth);
      pigment = mix(vec3(.66,.33,.15), pigment, growth);
    }
  #endif
  if (form.x == 12.) {
    float a = clockTime * 1.44 + life.x;
    mat2 flutter = mat2(cos(a),sin(a),-sin(a),cos(a));
    p.yz = flutter * p.yz;
    p.xy = flutter * p.xy;
  }
  vec3 wc = (instanceMatrix * vec4(p, 1.)).xyz;
  wc.y -= fallDistance;
  #if defined(CHERRY) && defined(COROLLA)
    if (wilt > 0. && form.w > 0.) {
      // Keep each blade, its reverse face and its dew on one trajectory.
      float seed = fract(life.x * .618034 + form.z * .713);
      float release = .03 + .46 * seed + .10 * (1. - life.y);
      float fall = clamp((wilt - release) / .42, 0., 1.);
      if (fall > 0.) {
        vec3 anchor = instanceMatrix[3].xyz;
        float scale = length(instanceMatrix[0].xyz);
        float spin = 6.2831853 * seed + 4. * fall;
        mat2 turn = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
        vec3 blade = p * scale;
        blade.xz = turn * blade.xz;
        blade.y *= .12 + .88 * (1. - fall);
        float flutter = sin(spin + 15. * fall) * (1. - fall);
        mat2 flip = mat2(cos(flutter), sin(flutter), -sin(flutter), cos(flutter));
        blade.xy = flip * blade.xy;
        vec3 facing = n;
        facing.xz = turn * facing.xz;
        facing.xy = flip * facing.xy;
        float free = smoothstep(0., .15, fall);
        wc = mix(wc, anchor + blade, free);
        n = mix(n, facing * mat3(instanceMatrix) / scale, free);
        wc.xz += fall * vec2(3. + 3. * sin(spin), 4. * cos(spin));
        wc.y += (ground + .06 - anchor.y) * fall * fall;
      }
    }
  #endif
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
  #if defined(SUNFLOWER_HEAD) || defined(SUNFLOWER_STEM)
    // Both meshes use the same hinge in world space, including shadow passes.
    float bend = sunflowerNeck.x;
    #ifdef SUNFLOWER_STEM
      bend *= smoothstep(0., 1., movement.w);
    #endif
    if (bend > 0.) {
      mat2 turn = mat2(cos(bend), sin(bend), -sin(bend), cos(bend));
      vec2 pivot = sunflowerNeck.yz;
      world.yz = pivot + turn * (world.yz - pivot);
      nrm.yz = turn * nrm.yz;
    }
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
}
`,et=`varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;
uniform float haze;
uniform bool picking, reflecting, roseVenation, tigerSpots, mottled, spathe;
uniform float ground;
varying float objectId;
#if defined(SUNFLOWER_HEAD) || defined(CAPSULE)
  varying float faceWeight;
#endif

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
  #if defined(SUNFLOWER_HEAD) || defined(CAPSULE)
    // Reconstruct the slope of the rim, hull or capsule after morphing.
    vec3 face = cross(dFdx(world), dFdy(world));
    if (faceWeight > 0. && dot(face, face) > 0.)
      N = normalize(mix(N, normalize(face), faceWeight));
  #endif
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
`;export{x as _,le as a,A as c,T as d,D as f,v as g,S as h,ce as i,w as l,y as m,de as n,ae as o,b as p,ue as r,se as s,et as t,O as u};