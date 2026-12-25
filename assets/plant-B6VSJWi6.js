const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./composite-3SVynBj5.js","./bloom-B1EDozau.js","./geometry-VX5GiFQ9.js","./three-core-CMZwUKQK.js","./shoots-6ZLh4dfv.js","./monocots-D8ja88A1.js","./woody-blooms-D7h8Ep1Y.js","./bouquet-TkV0ECO1.js","./flower-parts-BwHzSJh1.js","./orchard-DGAqIUaw.js","./waterlily-Dux1ocbs.js","./fragrant-CJ2hkVle.js","./meadow-B_-I_3sn.js","./indoor-Dt4u0OPx.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,t as n}from"./index-CFKcqZlb.js";import{J as r,z as i}from"./three-core-CMZwUKQK.js";import{f as a,g as o,h as s,i as c,l,m as u,n as d,o as f,p,r as m,s as h,t as g,u as _}from"./geometry-VX5GiFQ9.js";function v(e,t,n=!1){let r=new g,i=p(1094),s=_(n?0xddbc86:8804921);function c(e,t,n,o,l){let u=e.clone().add(a(t,n,-i(.31,.89)*n)),p=e.clone().lerp(u,.55).add(a(t+1.2,i(-.33,.25)*n,-.12*n)),m=f(e,p,u,7);for(let e=1;e<m.length-1;e++)m[e].y+=i(-.04,.04)*n;if(r.tube(m,e=>o*(1-.89*e),s,d.Bark,6,t),l>0)for(let e=0;e<3;e++)c(m[3+2*e],t+i(-1.1,1.1),n*i(.46,.68),o*.44,l-1)}if(n)for(let n=-2;n<2;n++){let i=e.clone().add(o(n*t,0,0)),a=i.clone().add(o(t,0,0));r.tube(f(i,i.clone().lerp(a,.5).add(o(0,-.16,0)),a,16),e=>t*(.074+.116*Math.sin(Math.PI*e)**.54),s,d.Stem,15);for(let e=0;e<7;e++)c(i,e*2.41,t*.43,t*.015,1)}else for(let n=0;n<9;n++)c(e,n*2.41,t*i(.51,.97),t*.086,3);return r.finish()}function y(e,t){let n=new g,r=p(178),i=_(0xf3d6a0);for(let s of e){let e=s.clone().add(o(0,-.23,0));if(t)for(let t=0;t<23;t++){let r=t*2.4,s=.24*Math.sqrt(t/23),c=a(r,.68,1).normalize();n.oval(e.clone().add(a(r,s,.15)),o(.103,.235,.083),i,d.Receptacle,11,c,t)}else n.oval(e,o(.245,.307,.245),_(0xb26a38),d.Receptacle,21),n.oval(e.clone().add(o(0,.193,0)),o(.126,.193,.126),i,d.Receptacle,15);for(let o=0;o<32;o++){let s=o*2.4,c=e.clone().add(a(s,r(.02,.12),t?.05:-.225)),l=f(c,c.clone().add(a(s,.42,-.34)),c.clone().add(a(s,r(.2,.85),r(-1.3,-.7))),10);for(let e of l.slice(1))e.x+=r(-.032,.032);n.tube(l,e=>.017-.014*e,i,d.Stem,5,o)}}return n.finish()}function b(e){let t=new g,n=p(233);for(let r=0;r<15;r++){let i=r*2.4,s=e.clone().add(a(i,n(.54,1.9),n(-1.68,-.35))),c=f(e,e.clone().add(a(i,1.55,.37)),s,18);for(let[e,t]of c.entries())t.y+=.074*Math.sin(1.04*e)*e/18;t.tube(c,e=>.069-.035*e,_(0xb8c9b0),d.Stem,9,r),t.oval(c[18],o(.037,.094,.037),_(7777362),d.Stem,9,s.clone().sub(c[17]).normalize())}return t.finish()}function x(e){let t=new g,n=p(368),r=_(0xc59960);for(let i of e){let e=f(i,i.clone().add(o(-.24,-1.2,.16)),i.clone().add(o(n(-.43,.39),-3.16,n(-.37,.28))),19);t.tube(e,e=>.136*(1-e)**1.36+.011,r,d.Bark,12);for(let i=0;i<34;i++){let o=2.4*i,s=e[1+Math.floor(i*.48)],c=n(.7,1.48)*(1-i/45),l=f(s,s.clone().add(a(o,.54*c,-.12)),s.clone().add(a(o+.18,c,-n(.44,.95))),8);t.tube(l,e=>.024-.02*e,r,d.Bark,5);for(let e of[3,5,7]){let n=l[e],i=n.clone().add(a(o+Math.sin(e)*.84,.27,-.36));t.tube([n,i],e=>.007-.005*e,r,d.Bark,4)}}}return t.finish()}function S(e,t){let n=new g,r=p(864),i=_(t?0xb27539:0xd1ad75),s=t?14:64;for(let c=0;c<s;c++){let s=2.4*c,l=e.clone().add(a(s,r(.74,2.01),t?r(-3.64,-1.57):r(-1.25,-.41))),u=f(e,e.clone().add(a(s+.45,1.29,-.44)),l,13);for(let e=1;e<u.length;e++)u[e].x+=r(-.053,.053);let p=t?r(.095,.187):r(.013,.029);n.tube(u,e=>p*(.77+.42*Math.sin(4*e)-.39*e*e)+.008,i,d.Bark,t?9:5);for(let e=4;e<14;e+=2){let t=u[e],c=t.clone().add(a(s+r(-1,1),r(.26,.87),-r(.21,.65)));n.tube(f(t,t.clone().lerp(c,.66).add(o(0,.126,0)),c,5),e=>.018-.015*e,i,d.Bark,4)}}return n.finish()}var C=Math.tan(36*Math.PI/360);function w(e){return e.leaf??t(e.species).featuredLeaf??0}function T(n,r,i,a){let{species:s,view:l,section:u,info:d,photographing:f}=n,p=t(s),m=a<.93,g=r.flowers[n.selected]??r.flowers[0],_=h(g),v=l===`portrait`,y=l===`macro`,b=l===`structure`,x=e(s),S=!!p.compactCup&&!n.variety,C=!y&&p.tilt!==void 0?p.tilt:x&&!n.selected?.5:.83,T=Math.atan2(g.axis.x,g.axis.z),E=Math.asin(g.axis.y),D=0,O={point:o(0,i.center-(v?.075:0),0).applyMatrix4(_),yaw:v?0:T*(p.softYaw&&!n.selected?.32:1)+.12,pitch:v?p.portraitPitch??.2:c(E*C,-1.38,1.38),height:(y?1.52:v?2.91:3.05)*g.size},k=(y?1.08:2.37)*g.size;if(l===`plant`||l===`leaf`||b&&u===`roots`)O=l===`plant`?r.whole:l===`leaf`?r.leaves[w(n)]??r.leaves[0]:r.rootView,l===`leaf`&&p.leafPose&&w(n)===p.leafPose.index&&(O={...O,yaw:p.leafPose.yaw,pitch:p.leafPose.pitch}),k=O.height*(l===`plant`?1.15:1.06);else if(b){let e=u===`spread`,t=u===`petal`,r=i.tips[n.petal-1]??i.tip,a=t?r.clone().multiplyScalar(p.singlePetalOffset??.81):o(0,e?.13:i.center,0);O.height=(e?6.16:t?2.25:1.89)*g.size,O.pitch=c(E+(t?.17:e?-.65:.22),-1.38,1.38),O.yaw=T+(t?Math.atan2(r.x,r.z)*.54:.07),t&&p.singlePetalHeight!==void 0&&(O.height=p.singlePetalHeight*g.size),p.spathe&&!e&&(t?a.set(0,.081,-.081):a.set(n.variety?.08:.25,.454,-.163),O.yaw=T-.144,O.height=(t?2.617:1.611)*g.size),O.point=a.applyMatrix4(_),k=O.height*(e?.97:.92)}else D=-.15*g.size;S&&(v||l===`flower`)&&(O.height=2.4*g.size,k=2.08*g.size);let A=.5,j=.47;return v&&(A=m?.5:.611,j=m?.399:.446,p.portrait&&(O.height=p.portrait.height*g.size,k=p.portrait.fit*g.size),m?O.height=Math.max(O.height,(S?3.18:3.68)*g.size):a<1.22&&(O.height*=1.11)),d&&(m?(j=.25,O.height=Math.max(7.8*g.size,O.height)):A=.317),b&&(j=m?.43:.45),f&&(A=.5,j=.47),{...O,point:O.point.clone(),height:Math.max(O.height,k/a),x:A,y:j,focus:D}}function E(e,t,n){let r=Math.atan2(Math.sin(t.yaw-e.yaw),Math.cos(t.yaw-e.yaw));return{point:e.point.clone().lerp(t.point,n),height:l(e.height,t.height,n),pitch:l(e.pitch,t.pitch,n),yaw:e.yaw+r*n,x:l(e.x,t.x,n),y:l(e.y,t.y,n),focus:l(e.focus,t.focus,n)}}var D=class{camera=new r(36,1,.027,220);pose;move;touched=!1;drift=0;distance=0;aim(e,t,n=!1){this.touched=n,!this.pose||!t?(this.pose=e,this.move=void 0,this.drift=0):this.move={from:this.pose,to:e,start:performance.now()}}stop(){this.pose&&(this.pose.yaw+=this.drift),this.drift=0,this.move=void 0,this.touched=!0}orbit(e,t){this.stop(),this.pose.yaw-=e*.006,this.pose.pitch=c(this.pose.pitch+t*.006,-1.552,1.552)}pan(e,t,n){this.stop();let r=this.pose.height/n;this.pose.point.addScaledVector(o(1,0,0).applyQuaternion(this.camera.quaternion),-e*r).addScaledVector(o(0,1,0).applyQuaternion(this.camera.quaternion),t*r)}zoom(e){this.stop(),this.pose.height=c(this.pose.height*e,.48,110)}update(e,t,n,r,i){if(this.move){let{from:e,to:t,start:r}=this.move,i=(n-r)/890;this.pose=E(e,t,u(i)),i>=1&&(this.move=void 0)}let{x:o,y:s,point:l,yaw:d,pitch:f,height:p}=this.pose;this.distance=p*.5/C,this.drift=i&&!this.touched?.06*Math.sin(r*.156):0;let m=a(d+this.drift,Math.cos(f),Math.sin(f));this.camera.position.copy(l).addScaledVector(m,this.distance),this.camera.lookAt(l),this.camera.near=c(this.distance*.015,.012,1),this.camera.far=Math.max(220,this.distance*3.1),this.camera.setViewOffset(e,t,e*(.5-o),t*(.5-s),e,t),this.camera.updateMatrixWorld()}get animating(){return!!this.move}get idle(){return!this.touched}},{sin:O,cos:k,abs:A,PI:j}=Math,M=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let d=e+n,f=o*o,p=Math.min(1,s*(1-.265*f**3-.079*f+.028*o*O(d))),m=u((p-.66)/.34),h=u(c*(1.27-.24*t)),g=O(p*j),_=.5*O(5*o+n)+.26*O(10*o+d)+.14*k(16*o+3*n)+.05*O(28*o+e)+.025*O(51*o+d),v=_*(.13+.87*m)*(1-t*.6),y=(1-t)**1.08,b=(.006+.984*y)*i,x=((.022+.08*y)*(1-p)+b*(.73*(1-(1-p)**2.34)+.24*m+.03*p+g*(.3*t**1.4-.035*y)))*(1+((.128+.24*t)*o+.042*O(o*3+n)-.059*f)*p+.078*v)+.069*p*g,S=(.54+t*.39-.087*t**4)*(1-(1-p)**(1.03+.32*y))-(.114*y**1.7+.089*y)*m**1.6+(-.054*o+.028*f+.081*v+.033*O(d))*p,C=e+o*((.89+.51*t)*r*(.72+.28*O(s*2.1)))+(.38+.58*t)*p+.054*_*p,w=(.28-.155*t)*(.24*(1-p)+O(j*p*.96)**.73);return a(C,l(w,x,h),l(p*(.86-.1*t),S,h))},N=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let l=s*(1-(.043+t*.07)*o*o),d=u(c*(1.28-.25*t)),f=(1.602-t*.79+.048*k(n))*d,p=O(j*l)**.84,m=(.12-t*.06)*(1-l)+i*l*O(f)+p*(.32-.29*d)*(1-.32*t),h=l*i*k(f)+.16*d*O(j*l*.88),g=r*(.36-.104*t)*(.017+O(j*l**.86)**.67),_=(.095*o*o+.028*o+.007*O(8*o+n))*p;return a(e,m-_*k(f),h+_*O(f)).add(a(e+j*.5,g*o+.025*l*O(n)))},P=({angle:e,phase:t,width:n,length:r},i,o,s)=>{let c=o*(1-.25*i**4-.084*i*i+.026*i*O(t)),d=u(s*1.18),f=.025*O(8*i+t)+.014*O(17*i+e),p=.18*O(j*c)+.22*c+.085*i*c+.16*i*i*c,m=l(.31*O(j*c),.07+r*(.89*c+.04*f),d),h=l(.91*c,p-.17*c**6+f*c**2,d),g=l(.23,.584,d)*n*O(j*c**1.19*.83)**.8;return a(e+.2*c,m,h).add(a(e+1.68,i*g))},F=({angle:e,layer:t,phase:n,width:r,length:i},o,s,c)=>{let l=s*(1-.31*o**4-.072*o**2-.115*Math.exp(-o*o*56)+.04*o*O(n)),d=u(c*(1.16-.16*t)),f=(1.48+.13*O(n)-.72*t)*d,p=O(j*l),m=.13*o*o+.05*o*O(e)+.044*O(o*5+n)*l**3,h=l*i*O(f)+.31*(1-d)*p-.75*m*l*k(f),g=l*i*k(f)+(m+.05)*l*O(f)+.04*p,_=r*(.535-.24*t)*(.035+O(j*l**1.34*.9)**.68),v=a(e,h,g).add(a(e+j*.5,o*_+l*.034*O(n)));if(d===1)return v;let y=s*(.992-.15*o**4-.035*o*o+.009*o*O(n)),b=(.29-.13*t)*(.15*(1-y)+O(j*y)**.72)*(1+.08*o);return a(e+.9*o*r+.37*y,b,(.83-.09*t)*y).lerp(v,1-(1-d)**2)};function I(e,t){return e===`rose`&&!t?{shape:M,rings:[5,6,6,5,5,4,3],center:.44,colors:[0xa3052d,0xff6782,0xffb8b4]}:e===`rose`?{shape:P,rings:[5],center:.22,colors:[0xfab530,0xffae57,0xfb4264]}:e===`lotus`&&!t?{shape:N,rings:[5,6,5,3],center:.33,colors:[0xffe487,0xffeedf,0xf45f99]}:e===`lotus`?{shape:N,rings:[6,6,5,5,4],center:.33,colors:[0xf4ed82,0xfffcef,0xfffbe8]}:t?{shape:F,rings:[6,6,6,5,4],center:.27,colors:[0xb62254,0xf67da5,0xffc3d9]}:{shape:F,rings:[5],center:.18,colors:[0xd53764,0xffd7df,0xfff5f1]}}function L(e,t,n){let r=t===`lotus`,i=_(t===`cherry`?0xb04751:6982968),c=r?4:5;for(let o=0;o<c;o++){let s=o*m/c,f=(e,n,i)=>{let o=e*2-1,c=t===`cherry`?.078+.29*O(j*n*.65):(r?.5:.4)*(.22*(1-n)+O(j*n)**.81),u=r?1.14:t===`cherry`?.47:.98,d=r?.62:t===`rose`?.64:.34,f=.02*O(n*9+s),p=.05+d*n+f,m=t===`cherry`?.99:.63*i+.36;return a(s+o*(.791-.781*(n*m)**(1.3+.48*O(s))+.042*O(n*26)),l(c,p,i),l(-.05+n*u,-.058-n*.12+.14*O(j*n)+f+n*n*.19*O(s),i))};e.grid(n?8:3,n?19:5,d.Sepal,o,-2,(e,t)=>({p:f(e,t,1),bud:f(e,t,0),half:f(e,t,.85),tint:i.clone().lerp(_(7225125),u((t-.72)*3)),offset:a(s,.42,-.54),occlusion:.52+.44*t}))}e.oval(o(0,-.11,0),o(.128,.15,.128),i,d.Receptacle,n?16:7,s,0,-2,()=>({offset:o(0,-.54,0)}))}function R(e,t,n,r){let i=p(522),c=t===`lotus`,l=r===`close`,u=c?.35:n?.19:.27,h=c?u:u*.34,g=r===`far`?0:(l?1:.39)*(c?154:t===`rose`?85:33),v=o(0,.33,0),y=c?.19:n?.038:.042,b=()=>({offset:v}),x=_(0xffb21c),S=_(0xffefa6),C=_(c?0xffdf52:0xced45a);if(e.tube([o(),o(0,h*.74,0),o(0,h,0)],e=>y*(.49+.51*e),C,d.Receptacle,l?32:9,1,-3,b),e.oval(o(0,h,0),o(y,.036,y),C,d.Receptacle,l?32:8,s,1,-3,b),!c&&r!==`far`){let n=t===`cherry`?1:13;for(let t=0;t<n;t++){let r=.012*Math.sqrt(t),i=a(t*2.4,r*.66,h-.012),c=a(t*2.4+.14,r,u+.065+.02*k(t*1.44)),l=n===1?.013:.006,p=i.clone().lerp(c,.6).add(o(.012,0,.006));e.tube(f(i,p,c,6),l,_(0xe1ea94),d.Filament,6,t,-3,b),e.oval(c,o(l*1.89,l*1.16,l*1.68),_(0xcacc69),d.Pollen,9,s,t,-3,b)}}if(c&&r!==`far`)for(let t=0;t<19;t++){let n=Math.sqrt(t/19),r=a(t*2.4,.157*n,u+.033-n**2*.015);e.oval(r,o(.024,.009,.024),_(0xc78f14),d.Receptacle,8,s,t,-3,b),e.oval(r.clone().addScaledVector(s,.005),o(.014,.009,.014),_(0x99a538),d.Pollen,7,s,t,-3,b)}for(let t=0;t<g;t++){let r=t*2.39996+i(-.04,.04),p=i(),h=a(r,y*.66,.03),g=y+(n?.048:.21)*(.21+.8*p),_=a(r+i(-.1,.1),g,u+i(.009,n?.081:.16)-.11*p),v=a(r,g*.75,_.y*.84),b=a(r,.21,.22),C=i(.004,.009)*(l?1:1.55),w=e=>({bud:o(e.x*.38,e.y,e.z*.38),half:o(e.x*.62,e.y,e.z*.62),offset:b});e.tube(f(h,v,_,l?5:2),C,S,d.Filament,l?5:3,p,-1,w);let T=x.clone().lerp(S,i(0,.61));if(e.oval(_,o(.013,c?.038:.025,.014),T,d.Pollen,l?7:4,_.clone().sub(v).normalize(),p,-1,w),l)for(let t=0;t<3;t++){let n=_.clone().add(a(i(0,m),.011,i(-.014,.014)));e.oval(n,o(.005,.004,.005),x,d.Pollen,4,s,t,-1,w)}}}function z(e,t,n){let{shape:r,rings:i,center:c,colors:l}=I(e,t),[f,h,v]=l.map(_),y=i.reduce((e,t)=>e+t,0),b=n===`close`,x=n===`far`,S=e===`lotus`,C=new g(!0),w=p(88+t),T=p(527+t),E=e===`cherry`&&x,D=E?4:b?40:x?5:14,O=E?2:b?30:x?4:12,k=0,j=[];i.forEach((e,t)=>{for(let n=0;n<e;n++,k++){let c=y===5?0:(t+.78*n/e)/(i.length-.3),l=n/e*m+2.41*t-.95+w(-.09,.09),p={angle:l,layer:c,phase:w(0,m),width:w(.96,1.055),length:w(.955,1.065)*(r===M?1:1-.21*c)},g=k+1,_=w(),N=a(l,1.07-.43*c,.34-c*.53),P=c*.32+_*.045,F=h.clone().lerp(v,w(0,.17));if(E&&t!==0&&t!==i.length-1||x&&t>0&&t%2&&t<i.length-1)continue;let I=(e,t,n)=>{let i=e*2-1;return r(p,i,t,n)};if(C.grid(D,O,d.Petal,_,g,(e,t)=>{let n=e*2-1,i=f.clone().lerp(F,u(t*(S?3.25:1.7))).lerp(v,u((t+.18*A(n)-(S?.62:.42))*1.42)*(1-c*.48));r===M&&i.lerp(f,c*c*.28);let a=(.21+.79*u(t*1.15))*(1-c*(r===M?.32:.05));return{p:I(e,t,1),half:I(e,t,.5),bud:I(e,t,0),tint:i,offset:N,occlusion:a,phase:P}}),j.push(I(.5,.71,1)),b&&k<16)for(let e=0;e<(k%3==0?10:4);e++){let e=T(.135,.865),t=T(.52,.962),n=I(e,t,1),r=.003+(S?.036:.028)*T()**4.5,i=I(e,t,0),a=I(e,t,.5);C.oval(n,o(r,r,r),F.clone().lerp(v,t*.54),d.Drop,r>.012?14:7,s,_,g,e=>({bud:e.clone().sub(n).add(i),half:e.clone().sub(n).add(a),offset:N,phase:P}))}}}),E?(C.oval(o(0,-.052,0),o(.18,.19,.18),_(0xb6515a),d.Sepal,4),C.oval(o(0,.16,0),o(.117,.16,.117),_(0xfabd56),d.Pollen,4)):(L(C,e,b),R(C,e,!S&&y>8,n));let N=j[0];return{shape:C.finish(),petals:y,center:c,tip:N,tips:j,labels:[{name:`花瓣`,point:N.clone().add(a(-.95,1.07,.34))},{name:`雄蕊`,point:o(S?.46:.287,y>8&&!S?.432:.57,.08)},{name:S?`花托`:`雌蕊`,point:o(0,S?.71:y>8?.59:.675,0)},{name:`花萼`,point:o(-.04,-.68,.16)}]}}var{sin:B,cos:V,PI:H}=Math,U=(e,t,n=.12,r=0)=>({point:e,height:t,pitch:n,yaw:r}),W=(e,t,n=1,r=1,i=0)=>({base:e,axis:t.normalize(),size:n,spin:i,openness:r,id:0});function G(e,t,n,r,i,a,c,l=!1){let u=-1-t.length,f=r.length(),p=r.clone().normalize(),m=o(.14*B(a),.89,.48+.4*V(a)).cross(p).normalize(),h=p.clone().cross(m),g=_(l?9009202:2511406).lerp(_(l?0xbbee68:6723383),.41+.34*B(a*55)),v=(e,t)=>{let o=c&&Math.abs(e)>.95?t*19%1*.11:0,s=i*(.005+B(H*t**.82)**.85)*(1-o),l=.042*B(12*t+a)+.014*B(t*46),u=s*(.16*Math.abs(e)-e*e*.21+e*l+e*(t-.5)*.53);return n.clone().addScaledVector(r,t).addScaledVector(m,s*e).addScaledVector(h,f*(.111*B(t*H)-.13*t*t)+u)};if(e.grid(c?10:4,c?58:9,d.Leaf,a,u,(e,t)=>({p:v(e*2-1,t),tint:g,occlusion:.68+.32*t})),c){let t=Array.from({length:15},(e,t)=>v(0,t/14));e.tube(t,e=>(.013-e*.012)*f,_(9349709),d.Stem,5,a,u);for(let t=0;t<5;t++){let n=.18+t*.145,r=(t%2?1:-1)*(.3+.13*V(a*32+t)),i=f*(.003+.015*B(t+a)**6);e.oval(v(r,n),o(i,i,i),g,d.Drop,12,s,a,u)}}t.push(U(v(0,.52),f*1.41,l?.93:.84,p.x*.56))}function K(){let e=new g,t=p(397),n=[],r=[W(o(),o(-.29,.69,.73)),W(o(1.29,-.39,-.71),o(.38,1,.01),.73,.17,2),W(o(-2.34,-.92,-3.2),o(-.37,.85,.53),.79,.75),W(o(2.2,-1.38,-2.25),o(.3,.67,.4),.86,.92,1.4),W(o(-.45,-1.66,-2.33),o(-.3,1,-.5),.94,.39,1.9)],i=o(.75,-7.82,-1.82);for(let e=0;e<16;e++){let n=e*2.4,o=i.clone().add(a(n,t(2.1,4.5),t(2.86,5.75)));o.z>-.4&&(o.y-=.7),r.push(W(o,a(n,.82,1),t(.53,.88),t(.08,1),n))}let c=_(6586419);function l(r,i,a,o){let l=r.clone().addScaledVector(i,a*.65),u=i.clone().cross(s).normalize(),f=t(0,16);e.tube([r,l],e=>(.016-.008*e)*a,c,d.Stem,6),G(e,n,l,i.clone().multiplyScalar(a*.87),a*.254,f,o);for(let t of[-1,1]){let s=r.clone().lerp(l,.48+t*.04);G(e,n,s,i.clone().multiplyScalar(a*.47).addScaledVector(u,a*.52*t),a*.184,f+t*.84,o)}}return r.forEach(({base:n,axis:r},s)=>{let u=n.clone().add(o(t(-.37,.4),-t(1.3,2),-t(.3,1.07)));s===0&&u.set(.38,-2.3,-.29);let p=n.clone().addScaledVector(r,-.109),m=f(i,u,p,18);m[17]=p.clone().addScaledVector(r,-.14),e.tube(m,e=>.038+(.046+.008*B(s))*(1-e),c,d.Stem,10,s),s===0&&(l(m[16],o(-.97,.152,-.198),1.27,!0),l(m[15],o(.94,.296,.012),1.18,!0),l(m[14],o(-.52,.04,.84),1.43,!0));for(let n=0;n<6;n++){let r=2.41*n+s,i=m[5+2*n-(s===0?3:0)];l(i,a(r,.92,t(.08,.6)),t(.58,1.04),s<2&&n>=4);let c=i.clone().add(a(r+2.8,.103,-.052));e.tube([i,i.clone().lerp(c,.6).add(o(0,.032,0)),c],e=>.043*(1.01-e),_(0x9c5835),d.Stem,6)}}),{stems:e.finish(),roots:v(i,2.37),flowers:r,leaves:n,ground:i.y,whole:U(o(.5,-3.56,-1.73),11.6),rootView:U(i.clone().add(o(0,-1.05,0)),7.9)}}function q(){let e=new g,t=p(44),n=[],r=[W(o(),o(-.14,.98,.13)),W(o(1.66,-.44,-1.6),o(.17,1,.1),.75,.13,1.1),W(o(-2.81,-.36,-2.64),o(-.24,1,-.1),.86,.83,2.3),W(o(3.41,-.69,-3.66),o(.1,1,-.26),.82,.64,2),W(o(.7,-1.21,-4.09),o(-.05,1,-.2),.85,.98,.5)],i=-3.82,l=o(0,-4.66,-.7);function u(n,r){let i=o(c(Math.round(n.x/1.38),-2,2)*1.38,l.y,l.z),a=n.clone().add(o(t(-.46,.34),-(n.y-l.y)*.79,t(-.2,.21)));e.tube(f(i,a,n,15),r,_(7771463),d.Stem,10)}r.forEach(e=>u(e.base,.036));let h=o(-1.63,-.71,.08);u(h,.033);let y=_(9742397);e.tube([h,h.clone().add(o(0,.38,0))],e=>.04+e**.62*.27,y,d.Receptacle,24),e.oval(h.clone().add(o(0,.38,0)),o(.311,.029,.311),y,d.Receptacle,26);for(let t=0;t<20;t++){let n=h.clone().add(a(t*2.4,Math.sqrt(t)*.057,.404));e.oval(n,o(.041,.019,.041),_(4808227),d.Pollen,8)}for(let r=0;r<18;r++){let c=2.4*r,l=t(1.21,1.92),f=a(c,t(2.3,5.1),r%3==0?-3.774:t(-3.31,-1.51));f.z-=1.34,r===0&&f.set(-1.55,-1.55,.22),r===1&&f.set(1.56,-1.44,.4),r===2&&f.set(-.46,-1.26,-2.69),u(f,.033);let p=f.y<-3.71?0:t(-.43,.51),h=_(1791298).lerp(_(9353800),t(0,.85));function g(e,t){let n=e*m,o=.65*B(4*n+c)+.32*V(7*n+r)+.13*B(13*n),s=l*t*(1+.043*o+.006*B(19*n)),u=.09*o*t**3+.007*V(n*22)*t;return a(n,s,Math.max(i-f.y,(.19*t**.54+u+p*t*B(n))*l)).add(f)}if(e.grid(r<3?136:82,r<3?15:7,d.Pad,r,-1-r,(e,t)=>({p:g(e,t),tint:h,occlusion:.55+.45*t})),r<5)for(let n=0;n<15;n++){let n=g(t(),t(.11,.92)),i=t(.01,.061);e.oval(n,o(i,i,i),h,d.Drop,15,s,r,-1-r)}n.push(U(f,l*2.74,1.08,.54))}return{stems:e.finish(),flowers:r,leaves:n,ground:i,roots:v(l,1.38,!0),whole:U(o(0,-1.65,-1.26),10.8,.33),rootView:U(l,7.32,.22)}}function J(){let e=p(725),t=new g,n=[],r=o(4.1,-30,-16.2),i=o(2.1,-17.4,-15.5),s=_(5715753),u=_(9196091),m=_(0xa35b47),h=[],y=f(r,o(5.87,-21.5,-17.7),i,16);t.tube(y,e=>1.28-.69*e+.28*Math.exp(-e*11)+.084*V(11*e),s,d.Bark,26);for(let e=0;e<7;e++){let n=e*2.39,i=r.clone().add(a(n,2.9+.52*B(n),-.19)),o=r.clone().add(a(n+.12,.91,.35));t.tube(f(y[3],o,i,7),e=>.7-.49*e,s,d.Bark,8,e)}function b(e,n){h.push(n);let r=n.base,i=r.clone().addScaledVector(n.axis,-.52*n.size),a=h.length<8;t.tube(f(e,i,r,a?6:2),n.size*.029,m,d.Stem,a?8:4)}let x=o(.38,.43,-1.06),S=f(i,o(8.8,-3.2,-8.42),x,28);t.tube(S,e=>l(.76,.091,e),s,d.Bark,14),b(x,W(o(),o(-.08,.45,1))),b(x,W(o(-1.17,.58,-.73),o(-.68,.38,.62),.76,.93,1)),b(x,W(o(.97,.89,-.82),o(.31,.87,.32),.68,.62,2)),b(x,W(o(.11,1.25,-1.41),o(-.21,1,.12),.71,.18)),b(S[26],W(o(1.21,-.52,-.31),o(.28,-.58,.84),.8,1,.28)),b(S[26],W(o(1.75,-.02,-.79),o(.66,.31,.41),.68,.29)),G(t,n,S[26],o(1.77,-.33,.32),.49,.48,!0,!0);let C=[],w=h.map(({base:e,axis:t,size:n})=>({center:e.clone().addScaledVector(t,.28*n),size:n}));function T(t,n,r){let i=e(2.1,4.2);for(let o=0;o<i;o++){let i=r+o*2.39,s=a(i,1,e(-.94,.74)).normalize(),c=t.clone().addScaledVector(s,n*e(.86,1.24)),l=W(c,s,n*e(.68,1.1),e()<.16?.24:e(.72,1),i),u=c.clone().addScaledVector(s,.28*l.size);w.some(e=>e.center.distanceToSquared(u)<(.59*(e.size+l.size))**2)||(w.push({center:u,size:l.size}),b(t,l))}e()<.28&&C.push({at:t,size:n,angle:r})}function E(n,r){for(let i=0;i<7;i++){let o=n[Math.floor((n.length-1)*(.26+.12*i))],c=r+2.4*i,p=o.clone().add(a(c,e(2.6,5.8),e(-.62,5.92))),m=f(o,o.clone().lerp(p,.48).add(a(c+1.21,.83,.44)),p,7);t.tube(m,e=>l(.22,.043,e),u,d.Bark,7);for(let n=0;n<5;n++){let r=m[2+n],i=r.clone().add(a(c+n*2.32,e(.98,2.8),e(-1,2.02)));t.tube([r,i],e=>.07-e*.041,s,d.Bark,5),T(i,e(.32,.63),c+n),e()<.86&&T(r.clone().lerp(i,e(.32,.62)),e(.26,.57),c+n+.94)}T(p,.51,c)}}for(let n=0;n<12;n++){let r=2.4*n+.57,o=y[Math.min(16,8+Math.round(n*.81))],c=17-n*1.13+e(-1.38,1.38),u=i.clone().add(a(r,c,e(3.5,7)+n*1.12));u.z=Math.min(u.z,-6.22);let p=o.clone().add(a(r+.26,c*.38,e(4.1,9.34))),m=f(o,p,u,15);for(let e=1;e<15;e++)m[e].add(a(r+1.45,.43*B(e*.69+n),.28*V(e*.9+n)));t.tube(m,e=>l(.57,.082,e),s,d.Bark,12,r),E(m,r)}E(S.slice(0,22),.75);let D=o();for(let{at:e,size:r,angle:i}of C){let o=w.filter(t=>t.center.distanceToSquared(e)<(2.6*r+t.size)**2),s,l=.46;for(let t=0;t<10;t++){let n=a(i+1.2+t*2.4,r*1.92,r*(.48+.85*B(t*1.7))),u=n.lengthSq(),d=1/0;for(let t of o){D.copy(t.center).sub(e);let i=c(D.dot(n)/u),a=r*(.05+.54*B(i*H)+.23*i*i);if((d=Math.min(d,(D.addScaledVector(n,-i).length()-a)/t.size))<=l)break}if(d>l&&(s=n,l=d),l>.85)break}s&&G(t,n,e,s,r*.53,i,!1,!0)}return{stems:t.finish(),flowers:h,leaves:n,ground:r.y,roots:v(r,7.23),whole:U(o(2.6,-11.2,-14.2),49.4,.036),rootView:U(r.clone().add(o(0,-2.6,0)),21)}}function Y(e){let t=e===`rose`?K():e===`lotus`?q():J();return t.flowers.forEach((e,t)=>{e.id=t}),t}var X=new Map,Z=new Map;for(let e of[`rose`,`lotus`,`cherry`])X.set(e,{bloom:(t,n)=>z(e,t,n),plant:()=>Y(e)});function Q(e){return X.get(e)}async function $(e){switch(e){case`sunflower`:case`chrysanthemum`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./composite-3SVynBj5.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),n(()=>import(`./shoots-6ZLh4dfv.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`tulip`:case`lily`:case`orchid`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./monocots-D8ja88A1.js`),__vite__mapDeps([5,1,2,3]),import.meta.url),n(()=>import(`./shoots-6ZLh4dfv.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`hydrangea`:case`plum`:case`peony`:case`camellia`:{let[t,{shoots:r}]=await Promise.all([n(()=>import(`./woody-blooms-D7h8Ep1Y.js`),__vite__mapDeps([6,1,2,3]),import.meta.url),n(()=>import(`./shoots-6ZLh4dfv.js`),__vite__mapDeps([4,2,3]),import.meta.url)]);return{bloom:t[e],plant:r[e]}}case`rugosa`:case`carnation`:case`lisianthus`:case`lactiflora`:{let t=await n(()=>import(`./bouquet-TkV0ECO1.js`),__vite__mapDeps([7,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:()=>t.bouquet(e)}}case`peach`:case`magnolia`:case`crabapple`:{let t=await n(()=>import(`./orchard-DGAqIUaw.js`),__vite__mapDeps([9,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:n=>t.orchard(e,n)}}case`waterlily`:{let e=await n(()=>import(`./waterlily-Dux1ocbs.js`),__vite__mapDeps([10,1,2,3,8,4]),import.meta.url);return{bloom:e.waterlily,plant:e.pool}}case`jasmine`:case`gardenia`:case`osmanthus`:case`lilac`:{let t=await n(()=>import(`./fragrant-CJ2hkVle.js`),__vite__mapDeps([11,1,2,3,8,4]),import.meta.url);return{bloom:t[e],plant:n=>t.fragrantPlant(e,n)}}case`daisy`:case`cosmos`:{let t=await n(()=>import(`./meadow-B_-I_3sn.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:t[e],plant:()=>t.flowerBed(e)}}case`rapeseed`:{let e=await n(()=>import(`./meadow-B_-I_3sn.js`),__vite__mapDeps([12,1,2,3,0,8,4]),import.meta.url);return{bloom:e.rapeseed,plant:e.canola}}case`clivia`:{let e=await n(()=>import(`./indoor-Dt4u0OPx.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.clivia,plant:e.fan}}case`anthurium`:{let e=await n(()=>import(`./indoor-Dt4u0OPx.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.anthurium,plant:e.spikes}}case`narcissus`:{let e=await n(()=>import(`./indoor-Dt4u0OPx.js`),__vite__mapDeps([13,1,2,3,8,4]),import.meta.url);return{bloom:e.narcissus,plant:e.daffodils}}default:return X.get(e)}}function ee(e){let t=X.get(e);if(t)return Promise.resolve(t);let n=Z.get(e);return n||(n=$(e).then(t=>(X.set(e,t),Z.delete(e),t),t=>{throw Z.delete(e),t}),Z.set(e,n)),n}function te(){return{mirror:{value:null},reflecting:{value:!1},waterReflection:{value:!1},radiance:{value:null},hasSky:{value:0},speciesId:{value:0},habitatYaw:{value:0},winter:{value:0},indoor:{value:!1},skyLift:{value:.28},extent:{value:19},spathe:{value:!1},tigerSpots:{value:!1},mottled:{value:!1},sunlight:{value:o()},ambient:{value:o()},sunDir:{value:o()},studio:{value:0},exposure:{value:1},haze:{value:.012},scenery:{value:1},ground:{value:0},origin:{value:o()},pond:{value:!1},clockTime:{value:0},breeze:{value:1},progress:{value:1},otherProgress:{value:1},isolate:{value:0},inspection:{value:0},picking:{value:!1},chosenPetal:{value:1},chosen:{value:0},spread:{value:0},peelCount:{value:0},depthAmount:{value:1},rayMatrix:{value:new i},mainVP:{value:new i},shadowVP:{value:new i},shadowUnit:{value:0},shadowRange:{value:0},shadowDepth:{value:null}}}var ne=`uniform sampler2D radiance;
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
`,re=`attribute vec3 tint;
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
`,ie=`varying vec2 tex;
varying vec3 world, nrm, pigment;
varying vec4 detail;
uniform float haze;
uniform bool picking, reflecting, tigerSpots, mottled, spathe;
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
    if (spathe && kind == 3.) {
      spec = .29;
      power = 48.;
      through = .32;
      rough = .081;
      albedo = mix(albedo, pigment, .66);
      glint = .053*fresnel;
    }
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
`;export{Q as a,T as c,S as d,v as f,te as i,b as l,re as n,ee as o,x as p,ne as r,D as s,ie as t,y as u};