// 2.32 · carros da rua: sedã, fusquinha, kombi, picape e ônibus. Lataria em caixa e detalhes pintados na lateral.
import {T,mesh,box,group,tex} from './cena.js';
import {tm,tom} from './quarto.js';
import {cb} from './salas.js';
const V='#26384f',V2='#4d7690',MATS={};
const pint=(id,w,h,f)=>MATS[id]||(MATS[id]=tm(tex(w,h,f)));
const plano=(g,id,x,y,w,h,z,W,H,f)=>{const m=pint(id,W,H,f);for(const s of[-1,1]){const q=new T.PlaneGeometry(w,h);if(s<0){const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i));}g.add(mesh(q,'#ffffff',x+w/2,y+h/2,s*z,{mat:m,ao:0,cast:false,r:[0,s<0?Math.PI:0,0]}));}};
const vidro=(c,x,y,w,h)=>{c.fillStyle=V;c.fillRect(x,y,w,h);c.fillStyle=V2;c.fillRect(x+1,y+1,Math.max(1,w*.4|0),h-2);};
const roda=(g,x,z,r=.2)=>g.add(mesh(new T.CylinderGeometry(r,r,.14,8).rotateX(Math.PI/2),'#1f2538',x,r,z,{ao:0}),mesh(new T.CylinderGeometry(r*.48,r*.48,.17,6).rotateX(Math.PI/2),'#d9dcd2',x,r,z,{ao:0}));
const rodas=(g,a,b,z,r)=>{for(const x of[a,b])for(const s of[-z,z])roda(g,x,s,r);};
const luzes=(g,f,t,y,z)=>{for(const s of[-z,z])g.add(box(f-.02,y,s-.1,.05,.14,.2,'#fff0b8',{ao:0}),box(t-.03,y,s-.09,.05,.13,.18,'#e2503f',{ao:0}));};
const para=(g,x,w,d)=>g.add(cb(x,.18,-d/2,w,.12,d,'#cfd3cb'));
const lataria=(c,W,H,k)=>{c.fillStyle=k;c.fillRect(0,0,W,H);c.fillStyle=tom(k,1.18);c.fillRect(0,0,W,2);c.fillStyle=tom(k,.78);c.fillRect(0,H-4,W,4);};
const MOD={
 seda(g,k){g.add(cb(-1,.22,-.46,2,.42,.92,k,{b:.03}),cb(-.55,.62,-.4,1.08,.36,.8,k,{b:.1}),box(-.6,.66,-.36,1.18,.24,.72,V,{ao:0}),box(-.3,.68,-.415,.52,.2,.83,V,{ao:0}));
  plano(g,'seda'+k,-.96,.25,1.92,.36,.468,64,12,c=>{lataria(c,64,12,k);c.fillStyle=tom(k,.66);c.fillRect(24,1,1,8);c.fillRect(40,1,1,8);c.fillStyle='#e8e4d4';c.fillRect(20,3,3,1);c.fillRect(36,3,3,1);});luzes(g,1,-1,.38,.3);para(g,.96,.1,.84);para(g,-1.06,.1,.84);rodas(g,-.62,.62,.46);},
 fusca(g,k){const lat=(p,w,z=0)=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q))),m=mesh(new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false}),k,0,0,-w/2+z,{ao:.12});g.add(m);};
  lat([[-.88,.24],[-.86,.5],[-.7,.72],[-.42,.98],[-.2,1.06],[.16,1.04],[.34,.94],[.46,.7],[.74,.62],[.88,.46],[.9,.24]],.68);lat([[-.92,.2],[-.88,.44],[-.68,.52],[-.44,.44],[-.36,.2]],.94);lat([[.3,.2],[.38,.44],[.62,.52],[.84,.44],[.92,.2]],.94);
  plano(g,'fusca'+k,-.42,.42,.84,.56,.345,32,20,c=>{c.fillStyle=k;c.fillRect(0,0,32,20);vidro(c,3,3,9,8);vidro(c,14,3,14,8);c.fillStyle=tom(k,.7);c.fillRect(13,2,1,18);c.fillRect(28,11,1,9);c.fillStyle='#e8e4d4';c.fillRect(0,14,32,1);});
  const p=box(-.02,-.13,-.27,.03,.26,.54,V,{ao:0});p.position.set(.42,.84,0);p.rotation.z=.42;g.add(p);const q=box(-.02,-.1,-.2,.03,.2,.4,V,{ao:0});q.position.set(-.57,.87,0);q.rotation.z=-.86;g.add(q);luzes(g,.9,-.9,.36,.34);para(g,.88,.07,.8);para(g,-.95,.07,.8);rodas(g,-.6,.6,.42,.2);},
 kombi(g,k){g.add(cb(-1.08,.22,-.47,2.12,.5,.94,k,{b:.02}),cb(-1.06,.7,-.45,2.08,.52,.9,'#fff3d6',{b:.05}),box(1.01,.78,-.36,.04,.3,.72,V,{ao:0}),box(1.02,.5,-.1,.05,.18,.2,'#fff3d6',{ao:0}));
  plano(g,'kombi'+k,-1.05,.26,2.06,.92,.474,72,32,c=>{lataria(c,72,32,k);c.fillStyle='#fff3d6';c.fillRect(0,0,72,15);for(let i=0;i<4;i++)vidro(c,3+i*17,4,14,9);c.fillStyle=tom(k,.68);c.fillRect(20,17,1,14);c.fillRect(37,17,1,14);c.fillRect(54,2,1,29);c.fillStyle='#e8e4d4';c.fillRect(0,15,72,1);c.fillRect(56,20,3,1);});luzes(g,1.04,-1.07,.42,.33);para(g,1.02,.08,.88);para(g,-1.13,.08,.88);rodas(g,-.66,.66,.45);
  g.add(cb(-.7,1.24,-.3,.7,.12,.6,'#a87d52'),cb(-.62,1.36,-.22,.3,.18,.4,'#2fa7a0'),cb(-.26,1.36,-.2,.22,.14,.36,'#e36c3e'));},
 picape(g,k){g.add(cb(-1.08,.24,-.46,2.16,.36,.92,k,{b:.02}),cb(-.12,.6,-.41,.72,.42,.82,k,{b:.08}),box(-.15,.66,-.34,.8,.26,.68,V,{ao:0}),cb(-1.08,.6,-.46,.94,.16,.08,k),cb(-1.08,.6,.38,.94,.16,.08,k),cb(-1.08,.6,-.38,.06,.16,.76,k),cb(-.98,.6,-.34,.4,.34,.42,'#c99a62'),cb(-.54,.6,-.3,.32,.24,.5,'#b5854e'),cb(-.9,.94,-.26,.26,.2,.3,'#d9b07a'));
  plano(g,'picape'+k,-1.04,.27,2.08,.5,.466,72,17,c=>{lataria(c,72,17,k);c.fillStyle=tom(k,.68);c.fillRect(32,0,1,14);c.fillRect(52,0,1,14);c.fillStyle='#fff3d6';c.fillRect(2,6,28,2);c.fillStyle='#e8e4d4';c.fillRect(46,4,3,1);});plano(g,'picv'+k,-.02,.66,.52,.28,.416,18,9,c=>{c.fillStyle=k;c.fillRect(0,0,18,9);vidro(c,1,1,16,7);});luzes(g,1.08,-1.08,.4,.32);para(g,1.05,.09,.86);para(g,-1.14,.09,.86);rodas(g,-.68,.68,.46,.22);},
 onibus(g,k){g.add(cb(-1.75,.26,-.52,3.5,1.24,1.04,'#fff3d6',{b:.03}),cb(-1.77,.26,-.53,3.54,.42,1.06,k),box(1.73,.78,-.42,.05,.44,.84,V,{ao:0}),box(1.74,1.28,-.36,.05,.16,.72,'#1b2036',{ao:0}),box(1.78,1.33,-.26,.01,.06,.52,'#f4ab2d',{ao:0}),cb(-.9,1.5,-.3,.8,.12,.6,'#d9dcd2'));
  plano(g,'onibus'+k,-1.72,.3,3.44,1.12,.536,112,36,c=>{lataria(c,112,36,'#fff3d6');c.fillStyle=k;c.fillRect(0,22,112,14);c.fillStyle='#f4ab2d';c.fillRect(0,20,112,2);for(let i=0;i<6;i++){vidro(c,4+i*15,5,12,11);if(i%2){c.fillStyle='#bc8662';c.fillRect(10+i*15,9,4,4);c.fillStyle='#2b2024';c.fillRect(10+i*15,8,4,2);}}c.fillStyle='#d9dcd2';c.fillRect(96,4,12,30);vidro(c,97,5,4,24);vidro(c,103,5,4,24);c.fillStyle='#fff3d6';c.fillRect(20,26,40,3);});luzes(g,1.77,-1.77,.42,.38);rodas(g,-1.1,1.0,.5,.24);}};
export function carro(k,tipo='seda'){const g=new T.Group();MOD[tipo](g,k);return g;}
// facho do farol, só de noite
const fT=()=>tex(32,16,c=>{for(let x=0;x<32;x+=2)for(let y=0;y<16;y+=2){const a=(1-x/32)*(1-Math.abs(y-7.5)/(3+x*.17));if(a>0){c.fillStyle='rgba(255,226,150,'+(a*.62).toFixed(2)+')';c.fillRect(x,y,2,2);}}});
let FM=null;export function facho(x){if(!FM)FM=new T.MeshBasicMaterial({map:fT(),transparent:true,depthWrite:false,blending:T.AdditiveBlending});const m=new T.Mesh(new T.PlaneGeometry(2.6,1.3).rotateX(-Math.PI/2),FM);m.position.set(x+1.3,.05,0);m.userData.vivo=true;return m;}
export const acende=n=>{if(FM)FM.opacity=n;};
