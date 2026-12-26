// Pessoas, escritório e sala da Atlas em low poly, no mesmo material do quarto.
import {T,mat,mesh,box,cyl,ball,group,tex,headphones,rng,MD} from './cena.js';
import {cabeca,boneco} from './gente.js';export {cabeca,boneco};
import {tb,paintT,woodT,TX,tm,mt,basic,blob,pl,tom,A,SALAS,glowT,hemiSol} from './quarto.js';
import {folhagem} from "./plantas.js";

// parede e objeto pintados com um ruído neutro; a cor vem dos vértices
TX.liso=paintT(32,32,'#f6f6f6',['#e4e4e4','#ffffff','#ececec']);
export const cb=(x,y,z,w,h,d,c,o={})=>tb(x,y,z,w,h,d,'liso',{c,ao:.16,...o});
export const cl=(x,y,z,r1,r2,h,n,c,o={})=>mesh(new T.CylinderGeometry(r1,r2,h,n),c,x,y+h/2,z,{mat:mt('liso'),...o});
export const bl=(x,y,z,r,c,s,o={})=>{const m=mesh(new T.SphereGeometry(r,o.a||7,o.v||5),c,x,y,z,{mat:mt('liso'),ao:.35,...o});if(s)m.scale.set(...s);return m;};
export const GIRO={up:0,down:Math.PI,left:Math.PI/2,right:-Math.PI/2};

/* ---------- pessoas ---------- */
const PB={};export function quem(k,n=0){const id=[k.shirt,k.hair,k.skin,k.pants,k.style,k.cap,k.apron,k.trim,k.hood,k.oculos,k.fone,k.sacola,n].join();return PB[id]||(PB[id]=boneco(k));}
export const cadeira=(c='#2b3145')=>{const g=group(0,0,0,blob(0,.05,1.3,1.2,.03),cb(-.32,.44,-.3,.64,.12,.6,c),cyl(0,.07,0,.05,.05,.36,4,'#505c60'),cb(-.3,.62,.24,.6,.5,.1,c));for(let i=0;i<5;i++){const a=i*1.257;g.add(mesh(new T.BoxGeometry(.36,.06,.09),'#252d49',Math.cos(a)*.18,.07,Math.sin(a)*.18,{r:[0,-a,0]}));}return g;};
export function planta(x,z,pot='#f3e3bd',s=1,n=7){const g=group(x,0,z,blob(.05,.05,1.4,1.3),cb(-.3,0,-.28,.6,.46,.56,pot,{b:-.12}),cb(-.26,.44,-.24,.52,.03,.48,'#4b3020'),folhagem(n));g.scale.setScalar(s);return g;}
export const monitor=(x,y,z,t,w=1.1,h=.66)=>{const g=group(x,y,z,cb(-w/2,.12,0,w,h,.1,'#2b3145'),cb(-.09,.02,.02,.18,.12,.08,'#2b3145'),cb(-.26,0,-.06,.52,.03,.26,'#2b3145')),s=new T.Mesh(new T.PlaneGeometry(w-.12,h-.12),basic(t));s.position.set(0,.12+h/2,.106);g.add(s);return g;};
const teclado=(x,y,z,w=.8)=>{const g=group(x,y,z,cb(0,0,0,w,.05,.3,'#e8e2d2'));for(let j=0;j<3;j++)for(let i=0;i<9;i++)g.add(box(.05+i*(w-.1)/9,.05,.04+j*.08,(w-.1)/9-.02,.015,.055,'#fffaf0',{ao:0}));return g;};
// quadro com moldura e desenho pintado
export const quadro=(x,y,z,w,h,fr,f,px=64)=>{const g=group(x,y,z,cb(-w/2,-h/2,0,w,h,.07,fr)),t=tex(px,Math.round(px*h/w),(c,W,H)=>f(c,W,H)),m=new T.Mesh(new T.PlaneGeometry(w-.12,h-.12),tm(t,{vc:false}));m.position.z=.076;g.add(m);return g;};
export const caixa=(c,x,y,z,w,h,d)=>cb(x,y,z,w,h,d,c);
export function piso(w,d,t,rx,rz){const c=t.clone();c.needsUpdate=true;c.repeat.set(rx||w,rz||d);return pl(tm(c,{vc:false}),w/2,0,d/2,w,d);}
// casca de cômodo com paredes cortadas, como no quarto
export function casca(S,w,d,o){const WH=o.h||3.4,cap=o.cap||'#3a3154',wall=paintT(64,64,o.parede,[tom(o.parede,.95),tom(o.parede,1.04)]);wall.repeat.set(w/2,WH/2);S.add(piso(w,d,o.piso,o.rx,o.rz));const m=new T.Mesh(new T.PlaneGeometry(w,WH),tm(wall,{vc:false}));m.position.set(w/2,WH/2,0);S.add(m);
 if(o.barra)S.add(cb(0,0,0,w,o.bh||1,.03,o.barra),cb(0,o.bh||1,0,w,.08,.06,tom(o.barra,1.25)));S.add(cb(0,0,0,w,.13,.05,o.rodape||'#7e5536'));const sd=tom(o.parede,.86);
 S.add(cb(-.36,-.5,-.36,w+.72,WH+.56,.33,sd),cb(-.36,WH+.02,-.36,w+.72,.05,.36,cap));for(const x of[-.36,w])S.add(cb(x,-.5,0,.36,1.05,d,sd),cb(x,.55,0,.36,.05,d+.36,cap));S.add(cb(-.36,-.5,d,w+.72,.62,.36,sd),cb(0,.12,d,w,.05,.36,cap));
 const e=tex(32,32,g=>{const q=g.createLinearGradient(0,0,0,32);q.addColorStop(0,'rgba(40,18,16,.5)');q.addColorStop(1,'rgba(40,18,16,0)');g.fillStyle=q;g.fillRect(0,0,32,32);}),em=basic(e,{transparent:true,depthWrite:false});S.add(pl(em,w/2,.012,.55,w,1.1));for(const[x,r]of[[.35,1],[w-.35,-1]]){const l=pl(em,x,.013,d/2,d,.7);l.rotation.z=r*Math.PI/2;S.add(l);}}
// janela com a vista da hora (a mesma textura do quarto)
export function janela(S,x0,x1,y0,y1,fr='#f3e3bd'){const w=x1-x0,h=y1-y0,m=new T.Mesh(new T.PlaneGeometry(w,h),basic(A.view));m.position.set((x0+x1)/2,(y0+y1)/2,.02);S.add(m,cb(x0-.08,y0-.08,0,w+.16,.1,.14,fr),cb(x0-.08,y1,0,w+.16,.1,.14,fr),cb(x0-.08,y0,0,.1,h,.14,fr),cb(x1-.02,y0,0,.1,h,.14,fr),cb((x0+x1)/2-.04,y0,0,.08,h,.1,fr),cb(x0,(y0+y1)/2-.03,0,w,.06,.1,fr),cb(x0-.18,y0-.14,0,w+.36,.08,.28,tom(fr,1.05)));}
export function cena(fundo='#151b30'){const S=new T.Scene();S.background=new T.Color(fundo);const l=hemiSol(S);S.userData.luz=l;return S;}
export const lamp=(S,x,y,z,c='#ffd9a0',i=5,r=5)=>{const l=new T.PointLight(c,i,r,1.4);l.position.set(x,y,z);l.userData.i=i;S.add(l);return l;};
const AREA_N=11;

/* ---------- escritório ---------- */
SALAS.escritorio=()=>{const S=cena(),E={};const pt=paintT(64,64,'#8f9ca0',['#87949a','#9aa7aa'],g=>{g.fillStyle='#77858b';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);g.fillStyle='#a5b1b3';g.fillRect(2,2,62,1);});
 casca(S,8,8,{parede:'#f4e6cb',piso:pt,rx:4,rz:4,rodape:'#828c8e',cap:'#2d3a5c',barra:'#3a7f97',bh:.7});janela(S,.35,2.35,1.35,3,'#505c60');
 S.add(cb(2.6,0,2.7,3.8,.04,3.7,'#39566b'),cb(2.75,.02,2.85,3.5,.035,3.4,'#4a6f86'),cb(2.95,.03,3.05,3.1,.035,.08,'#7fb4c4'),cb(2.95,.03,5.97,3.1,.035,.08,'#7fb4c4'));
 S.add(quadro(3.3,2.35,.02,1.3,1.05,'#929c9d',(g,W,H)=>{g.fillStyle='#fff5df';g.fillRect(0,0,W,H);[14,22,18,30,38].forEach((h,i)=>{g.fillStyle=i===4?'#7b9718':'#2c92da';g.fillRect(6+i*11,H-4-h,8,h);});g.fillStyle='#e36c3e';for(let i=0;i<50;i++)g.fillRect(6+i,H-22-i*.45,2,2);}),
  quadro(4.9,2.35,.02,1.5,1,'#8d4a38',(g,W,H)=>{g.fillStyle='#cf8d55';g.fillRect(0,0,W,H);[['#eeb2b9',4,5],['#9ad7ff',24,9],['#ffd477',44,4]].forEach(([c,x,y])=>{g.fillStyle='#fff5df';g.fillRect(x,y,16,24);g.fillStyle=c;g.fillRect(x+3,y+3,10,10);g.fillStyle='#4b3020';g.fillRect(x+3,y+16,10,2);g.fillStyle='#d6534f';g.fillRect(x+7,y-1,3,3);});}),
  quadro(6.3,2.4,.02,1.15,.8,'#151b30',(g,W,H)=>{g.fillStyle='#fff5df';g.fillRect(0,0,W,H);g.fillStyle='#8969db';g.fillRect(0,0,W,7);['#eeb2b9','#9ad7ff','#dfdc21'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(5,12+i*9,7,6);g.fillStyle='#b4bbbb';g.fillRect(16,14+i*9,36-i*8,2);});}));
 S.add(planta(.5,.85,'#f3e3bd',.9),planta(7.55,3,'#f3e3bd',.8));
 // cofre, bebedouro, porta e palete
 S.add(blob(.4,1.5,1.2,1.2),cb(.08,0,1.2,.66,.62,.62,'#505c60'),mesh(new T.CylinderGeometry(.15,.15,.06,8).rotateX(Math.PI/2),'#d7c79a',.41,.32,1.84),box(.38,.2,1.86,.06,.24,.04,'#8c6241'),
  blob(.35,7.5,.9,.9),cb(.12,0,7.3,.42,.9,.42,'#fff5df'),cl(.33,.9,7.51,.17,.17,.45,7,'#8fd3f2'),cb(-.4,0,6.4,.46,.72,1.3,'#a77d56'),ball(.1,.42,7.4,.06,'#d7c79a',{a:6,v:4}),cb(.14,0,6.5,.7,.04,1.1,'#8a6aa5'),cb(6.05,0,4,1.75,.1,1.85,'#a98554'));
 // mesa do fundador
 S.add(blob(4.95,.95,4.2,2.3),cb(3.35,.78,.1,3.15,.1,1.38,'#fff5df'),cb(5.55,0,.15,.86,.78,1.22,'#dcd0b4'),cb(3.42,0,.2,.11,.78,.11,'#717c7f'),cb(3.42,0,1.3,.11,.78,.11,'#717c7f'));for(const y of[.12,.45])S.add(cb(5.63,y,1.36,.7,.27,.05,'#f3e3bd'),box(5.88,y+.11,1.41,.2,.05,.04,'#929c9d'));
 S.add(monitor(4.8,.88,.36,A.scr,1.5,.86),teclado(4.35,.88,.95,.95),box(5.42,.88,1.02,.13,.06,.18,'#fff5df'),cl(3.66,.88,1.12,.1,.09,.2,6,'#8a6aa5'),cb(3.5,.88,.32,.6,.06,.45,'#7b9718'),box(3.56,.94,.38,.48,.02,.32,'#fff5df',{ao:0}),cb(6.0,.88,.3,.24,.18,.24,'#f3e3bd'));for(let i=0;i<4;i++)S.add(mesh(new T.ConeGeometry(.06,.34,4),'#6d8814',6.12+[-.06,.06,0,0][i],1.2,.42+[0,0,-.06,.06][i]));
 // estante de produtos
 S.add(blob(7.35,.5,1.8,1.3),cb(6.75,0,0,1.2,1.95,.1,'#dcd0b4'),cb(6.75,0,0,.07,1.95,.55,'#f3e3bd'),cb(7.88,0,0,.07,1.95,.55,'#f3e3bd'));for(const y of[0,.62,1.24,1.9])S.add(cb(6.75,y,0,1.2,.06,.55,'#fff5df'));E.prat=group(0,0,0);S.add(E.prat);
 // mesas da equipe
 E.mesa=[[1.7,5.15],[3.8,5.15]].map(([x,z],i)=>{const t=tex(24,14,()=>{});S.add(blob(x,z-1.1,2.2,1.5),cb(x-.8,.72,z-1.55,1.6,.07,.8,'#fff5df'),cb(x-.75,0,z-1.5,.08,.72,.7,'#717c7f'),cb(x+.67,0,z-1.5,.08,.72,.7,'#717c7f'),monitor(x,.79,z-1.35,t,.95,.56),teclado(x-.32,.79,z-1.02,.62),cl(x+(i?-.6:.6),.79,z-1,.08,.07,.17,6,i?'#f49a70':'#6d8814'));const c=cadeira('#3a4668');c.position.set(x,0,z);S.add(c);return{x,z,t,c};});
 // 2.17 · canto de descanso: pebolim, café e sofá
 {const g=group(4.3,0,6.85,cb(-.8,.62,-.4,1.6,.3,.8,'#8d4a38'),cb(-.72,.86,-.33,1.44,.05,.66,'#6d9a2c'),cb(-.01,.905,-.33,.02,.006,.66,'#fff3d6'),cb(-.8,.9,-.4,1.6,.07,.07,'#c07a4a'),cb(-.8,.9,.33,1.6,.07,.07,'#c07a4a'),cb(-.8,.9,-.33,.08,.07,.66,'#c07a4a'),cb(.72,.9,-.33,.08,.07,.66,'#c07a4a'));for(const x of[-.7,.58])for(const z of[-.34,.22])g.add(cb(x,0,z,.12,.64,.12,'#5e3426'));E.barra=[-.52,-.18,.18,.52].map((x,i)=>{const b=group(x,.99,0,mesh(new T.CylinderGeometry(.018,.018,1.06,6).rotateX(Math.PI/2),'#d5d9d8',0,0,0),mesh(new T.CylinderGeometry(.04,.04,.14,6).rotateX(Math.PI/2),'#1f2646',0,0,i%2?.6:-.6));for(const z of i%3?[-.2,0,.2]:[-.12,.12])b.add(cb(-.03,-.12,z-.035,.06,.2,.07,i%2?'#e2503f':'#2f7fb0'),ball(0,.1,z,.04,'#efc9a7',{a:6,v:4}));g.add(b);return b;});E.bol=ball(.1,.9,.05,.04,'#fff3d6',{a:6,v:4});g.add(E.bol);S.add(blob(4.3,6.95,2.3,1.4),g);}
 S.add(blob(1.85,7.45,2.2,.9),cb(.98,0,7.3,1.74,.86,.48,'#3a7f97'),cb(.93,.86,7.25,1.84,.07,.56,'#fff5df'),cb(1.1,.93,7.36,.42,.42,.36,'#2b3145'),cb(1.15,.98,7.33,.32,.16,.05,'#c8d2d6'),cb(1.13,1.35,7.38,.36,.05,.3,'#e2503f'));for(const[x,c2]of[[1.72,'#f49a70'],[1.92,'#9ad7ff'],[2.1,'#ffd477']])S.add(cl(x,.93,7.48,.065,.055,.13,7,c2));S.add(cl(2.45,.93,7.5,.16,.12,.05,8,'#fff3d6'),ball(2.4,1.02,7.5,.07,'#e2503f',{a:6,v:5}),ball(2.52,1.02,7.47,.07,'#88a51b',{a:6,v:5}),ball(2.46,1.09,7.53,.065,'#f4ab2d',{a:6,v:5}));
 E.vapor=[0,1,2].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(.1,.1),basic(null,{color:'#ffffff',transparent:true,opacity:.3,depthWrite:false}));m.position.set(1.32+(i-1)*.05,1.5,7.5);S.add(m);return m;});
 S.add(cb(5.55,.005,6.1,2.3,.03,1.7,'#c9563c'),cb(5.68,.012,6.22,2.05,.03,1.46,'#e2875a'),blob(7.4,6.95,1.4,2),cb(7,.08,6.2,.85,.32,1.5,'#d99a2b'),cb(7.62,.3,6.2,.24,.6,1.5,'#c4841f'),cb(7,.3,6.14,.85,.3,.18,'#c4841f'),cb(7,.3,7.58,.85,.3,.18,'#c4841f'),cb(7.04,.4,6.34,.56,.07,.6,'#eab04a'),cb(7.04,.4,6.97,.56,.07,.6,'#eab04a'));{const a=cb(7.42,.46,6.36,.12,.34,.36,'#3a7f97');a.rotation.z=-.25;S.add(a);}
 S.add(cl(6.35,0,6.97,.06,.09,.34,7,'#5e3426'),cl(6.35,.34,6.97,.34,.32,.05,12,'#c07a4a'),cb(6.18,.39,6.85,.26,.025,.2,'#2f7fb0'),cb(6.2,.415,6.87,.24,.02,.18,'#ffd477'),cl(6.48,.39,7.12,.05,.045,.1,7,'#fff3d6'));
 // 2.21 · lembranças: o Caramelo na almofada, copas por unidades vendidas e o quadro da aposta
 {const p='#c98a4a',g=group(5.95,0,5.55,cl(0,0,0,.5,.46,.12,12,'#3a7f97'),cl(0,.12,0,.4,.4,.03,12,'#9ad7ff'));const c=group(0,.15,0,cb(-.3,0,-.14,.56,.2,.3,p),cb(-.46,.02,-.22,.22,.19,.24,p),cb(-.57,.03,-.17,.13,.09,.14,'#f0d2a0'),box(-.6,.1,-.13,.03,.04,.06,'#2b2233',{ao:0}),box(-.37,.12,-.23,.12,.12,.05,'#8a5a30',{ao:0}),cb(.22,.02,.1,.24,.07,.07,p),cb(-.27,.01,-.15,.06,.2,.32,'#e2503f'));g.add(c);E.cao=g;E.cor=c;S.add(g);}
 E.copa=['#c07a4a','#d5d9d8','#f4c53d'].map((c,i)=>{const g=group(6.98+i*.36,1.96,.26,cb(-.1,0,-.08,.2,.07,.16,'#5e3426'),cl(0,.07,0,.025,.04,.1,6,c),cl(0,.17,0,.12,.06,.17,8,c),box(-.17,.27,0,.06,.1,.03,c,{ao:0}),box(.17,.27,0,.06,.1,.03,c,{ao:0}));S.add(g);return g;});
 E.apo=group(.42,.64,1.42,cb(-.24,0,-.04,.48,.4,.06,'#c07a4a'),box(0,.2,.03,.38,.3,.02,'#fff3d6',{ao:0}),box(0,.22,.045,.2,.05,.02,'#48b875',{ao:0}),box(0,.13,.045,.26,.03,.02,'#b4bbbb',{ao:0}));S.add(E.apo);
 E.luz=[lamp(S,4.9,2.6,1.8,'#fff1d0',3,6),lamp(S,2.8,2.6,5,'#fff1d0',3,6)];
 return{S,pose(o){let jogando=false;E.mesa.forEach((m,i)=>{const p=o.equipe&&o.equipe[i],g=m.t.image.getContext('2d');g.fillStyle=p?'#1d3557':'#252d49';g.fillRect(0,0,24,14);if(p){for(let j=0;j<4;j++){g.fillStyle=['#9ad7ff','#ffd477','#fff5df','#48b875'][(j+i)%4];g.fillRect(2,2+j*3,5+((Math.floor(o.t*2)+j*3+i)%4)*4,1);}}m.t.needsUpdate=true;m.c.rotation.y=p?0:.6;if(p){const b=quem(p,'e'+i);if(b.g.parent!==S)S.add(b.g);b.g.visible=!p.fora;const w=p.anda;b.g.position.set(w?w.x:m.x,0,w?w.y:m.z+.02);b.pose(w?{dir:w.dir||'left',move:!!w.move||!w.dir,t:o.t+i,modo:w.modo||'anda',emo:w.emo||p.emo}:{dir:'up',t:o.t+i,modo:'digita',emo:p.emo});if(w?.x>3&&w.y>6&&!w.move&&w.modo!=='senta')jogando=true;m.b=b;}else if(m.b)m.b.g.visible=false;});
  {const q=o.lembr||{};E.cao.visible=!!q.cao;E.cor.scale.y=1+Math.sin(o.t*1.7)*.05;E.copa.forEach((c,i)=>c.visible=i<(q.copas||0));E.apo.visible=q.aposta>0;}
  E.barra.forEach((b,i)=>{b.rotation.x=jogando?Math.sin(o.t*(7+i*1.7)+i*2)*1.1:0;});E.bol.position.set(jogando?Math.sin(o.t*5.3)*.62:.1,.9,jogando?Math.sin(o.t*3.7+1)*.26:.05);E.vapor.forEach((v,i)=>{const k=(o.t*.5+i/3)%1;v.position.y=1.5+k*.35;v.scale.setScalar(.6+k*.7);v.material.opacity=.4*(1-k);});
  const id=JSON.stringify(o.estoque||{});if(E.id!==id){E.id=id;E.prat.clear();const ks=Object.keys(o.estoque||{}).filter(k=>o.estoque[k]>0);for(let r=0;r<3;r++){const y=1.3-r*.62,k=ks[r];if(k){const n=Math.min(3,Math.ceil(o.estoque[k]/10));for(let i=0;i<n;i++){const q=produto(k);q.scale.setScalar(.2);q.position.set(7+i*.34,y+.2,.32);E.prat.add(q);}}else for(let i=0;i<4;i++)E.prat.add(cb(6.88+i*.26,y,.18,.2,.34-(i%2)*.08,.26,['#dd5d2d','#1676b9','#f4ab2d','#88a51b'][(i+r)%4]));}}
  E.luz.forEach(l=>l.intensity=1.5+o.noite*4);}};};

/* ---------- modelos de produto ---------- */
export function produto(k,c='#8a6aa5'){if(k==='headphones')return headphones('#fff5df',c);const g=new T.Group();
 if(k==='keyboard'){g.add(cb(-1,-.2,-.42,2,.2,.84,c));for(let j=0;j<3;j++)for(let i=0;i<7;i++)g.add(box(-.9+i*.26,0,-.32+j*.23,.21,.1,.17,j===2&&i===6?'#f4ab2d':'#fff5df'));}
 else if(k==='mouse'){g.add(bl(0,-.1,0,.6,c,[.85,.72,1.2]),box(-.06,.2,-.42,.12,.12,.22,'#f4ab2d',{ao:0}),box(-.015,.2,-.62,.03,.2,.5,'#2d3653',{ao:0}));}
 else{g.add(cb(-.5,-.75,-.35,1,1.5,.7,c,{b:.03}));for(const[y,r]of[[-.25,.36],[.42,.2]])g.add(mesh(new T.CylinderGeometry(r,r,.08,10).rotateX(Math.PI/2),'#252d49',0,y,.37,{ao:0}),mesh(new T.CylinderGeometry(r*.45,r*.3,.08,8).rotateX(Math.PI/2),'#f4ab2d',0,y,.41,{ao:0}));}return g;}

/* ---------- sala de vidro da Atlas, dentro do escritório aberto ---------- */
const COL=[{shirt:'#1676b9',hair:'#4b3020',skin:'#bb805a',style:'curly'},{shirt:'#cc79a7',hair:'#754630',skin:'#efc9a7',style:'long'},{shirt:'#607a11',hair:'#c99b4b',skin:'#e8b991',style:'bun'}];
export const CHEFE={shirt:'#f3e3bd',hair:'#929c9d',skin:'#e8b991',pants:'#4b3020',gravata:'#9f3c20',oculos:true};
SALAS.atlas=()=>{const S=cena(),E={};const p1=paintT(64,64,'#d8d8d0',['#ccccc4','#e2e2da'],g=>{g.fillStyle='#bfc4c2';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);}),f=p1.clone();f.needsUpdate=true;f.repeat.set(15,11);S.add(pl(tm(f,{vc:false}),4,-.01,8,30,22));
 const cp=paintT(32,32,'#4f6b7a',['#486370','#587584']);S.add(piso(8,8,cp,4,4));
 // parede do fundo do prédio com janelões
 const z=-1.6;S.add(cb(-11,0,z-.4,30,4.2,.4,'#efe2c6'),cb(-11,4.2,z-.45,30,.08,.5,'#2d3a5c'),cb(-11,0,z,30,.6,.05,'#3a7f97'));for(const x of[-6.6,-2.2,2.2,6.6,11]){const m=new T.Mesh(new T.PlaneGeometry(3,2.2),basic(A.view));m.position.set(x,2.2,z+.02);S.add(m);for(const q of[-1.55,-.04,1.47])S.add(cb(x+q,1.05,z,.09,2.3,.1,'#505c60'));S.add(cb(x-1.55,1.02,z,3.1,.09,.16,'#505c60'),cb(x-1.55,3.28,z,3.1,.09,.1,'#505c60'));}
 // vidro com estrutura de metal
 const vid=basic(null,{transparent:true,opacity:.17,depthWrite:false,color:'#c8ecfa',side:T.DoubleSide}),V=(w,h,x,y,zz,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),vid);m.position.set(x,y,zz);m.rotation.y=ry||0;m.renderOrder=3;S.add(m);};V(8,2.7,4,1.35,0);V(8,2,0,1,4,Math.PI/2);V(8,2,8,1,4,Math.PI/2);
 for(let i=0;i<=4;i++)S.add(cb(i*2-.05,0,-.05,.1,2.75,.1,'#505c60'));S.add(cb(-.05,2.7,-.05,8.1,.1,.1,'#505c60'),cb(-.05,0,-.05,8.1,.1,.1,'#505c60'));for(const x of[0,8]){for(const q of[2.6,5.3,8])S.add(cb(x-.05,0,q-.05,.1,2,.1,'#505c60'));S.add(cb(x-.05,2,0,.1,.1,8,'#505c60'),cb(x-.05,0,0,.1,.08,8,'#505c60'));}
 const lt=tex(128,24,g=>{g.clearRect(0,0,128,24);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,0,128,24);g.fillStyle='#e36c3e';const L={A:['.X.','X.X','XXX','X.X','X.X'],T:['XXX','.X.','.X.','.X.','.X.'],L:['X..','X..','X..','X..','XXX'],S:['.XX','X..','.X.','..X','XX.']};[...'ATLAS'].forEach((c,i)=>L[c].forEach((r,j)=>[...r].forEach((q,n)=>{if(q==='X')g.fillRect(22+i*18+n*4,2+j*4,4,4);})));}),fx=new T.Mesh(new T.PlaneGeometry(3,.56),basic(lt,{transparent:true}));fx.position.set(4,1.95,.03);S.add(fx);
 // arquivo, plantas, lixeira
 S.add(blob(.5,.6,1.3,1),cb(.12,0,.25,.72,1.05,.55,'#929c9d'));for(const y of[.1,.55])S.add(cb(.18,y,.79,.6,.38,.04,'#b4bbbb'),box(.38,y+.18,.83,.2,.05,.03,'#505c60'));S.add(planta(.55,7.3,'#f3e3bd',.85),planta(7.45,7.3,'#f3e3bd',.85),planta(-3.3,7.7,'#f49a70',1),planta(11.4,7.6,'#f49a70',1),cl(5.95,0,1.75,.16,.13,.4,7,'#717c7f'));
 // sua mesa
 S.add(blob(4.1,1.4,4,2),cb(2.55,.72,.7,3.1,.08,1.2,'#f3e3bd'),cb(2.6,0,.75,.08,.72,1.1,'#717c7f'),cb(5.52,0,.75,.08,.72,1.1,'#717c7f'));E.tela=tex(32,20,()=>{});S.add(monitor(4.1,.8,.88,E.tela,1.2,.7),teclado(3.75,.8,1.4,.75),cl(5.2,.8,1.1,.1,.09,.2,6,'#f49a70'));E.cad=group(3.05,.8,1.5,cb(-.32,0,-.22,.64,.06,.46,'#252d49'),box(-.27,.06,-.18,.54,.02,.38,'#fff5df',{ao:0}),box(-.2,.081,-.1,.3,.01,.03,'#929c9d',{ao:0}),box(-.2,.081,0,.36,.01,.03,'#929c9d',{ao:0}),box(.3,.02,-.2,.03,.02,.5,'#f4ab2d',{ao:0}));S.add(E.cad);
 // prancheta com a planta azul
 {const g=group(1.4,.95,4.05,cb(-.95,-.04,-.62,1.9,.07,1.24,'#b58a61')),t=tex(64,42,q=>{q.fillStyle='#2f68a8';q.fillRect(0,0,64,42);q.fillStyle='#7fb0dc';for(let i=0;i<9;i++)q.fillRect(i*8,0,1,42);for(let i=0;i<6;i++)q.fillRect(0,i*8,64,1);q.strokeStyle='#fff';q.lineWidth=2;q.strokeRect(14,10,14,14);q.strokeRect(34,10,16,22);}),m=pl(tm(t,{vc:false}),0,.035,0,1.7,1.05);g.add(m);g.rotation.x=.42;S.add(blob(1.4,4.2,2.2,1.6),g);for(const x of[.65,2.05])S.add(cb(x,0,4.4,.09,.75,.09,'#7e5536'),cb(x,0,3.7,.09,1.1,.09,'#7e5536'));}
 // quadro no cavalete
 {const g=group(7,0,.75,quadro(0,1.55,0,1.65,1.45,'#7e5536',(q,W,H)=>{q.fillStyle='#cf8d55';q.fillRect(0,0,W,H);for(let j=0;j<3;j++)for(let i=0;i<3;i++){q.fillStyle=(i+j)%2?'#d5d9d8':'#fdedcf';q.fillRect(4+i*11,6+j*9,9,7);}q.fillStyle='#f0e442';q.fillRect(15,15,9,7);[['#ffd477',42,6],['#84cdfe',44,22],['#cc79a7',8,40]].forEach(([c,x,y])=>{q.fillStyle=c;q.fillRect(x,y,12,12);});}));for(const x of[-.7,.62])g.add(cb(x,0,-.06,.08,2.3,.08,'#7e5536'));g.add(blob(0,.2,1.8,1));S.add(g);}
 // mesas dos colegas do lado de fora
 E.col=[[-2.3,2.7],[-2.3,6.3],[10.2,4.6]].map(([x,z2],i)=>{const t=tex(24,14,()=>{});S.add(blob(x,z2-1,2.6,1.6),cb(x-1,.72,z2-1.5,2,.07,.85,'#f3e3bd'),cb(x-.95,0,z2-1.45,.08,.72,.75,'#717c7f'),cb(x+.87,0,z2-1.45,.08,.72,.75,'#717c7f'),monitor(x,.79,z2-1.3,t,.95,.56),teclado(x-.32,.79,z2-1,.62));const c=cadeira('#505c60');c.position.set(x,0,z2);const b=boneco(COL[i]);b.g.position.set(x,0,z2);S.add(c,b.g);return{t,b};});
 const c=cadeira('#505c60');c.position.set(4.1,0,2.45);S.add(c);E.chefe=boneco(CHEFE);E.chefe.g.position.set(6,0,2.85);S.add(E.chefe.g);lamp(S,4,3,3,'#fff1d0',4,8);
 return{S,pose(o){E.col.forEach((q,i)=>{const g=q.t.image.getContext('2d');g.fillStyle='#1d3557';g.fillRect(0,0,24,14);for(let j=0;j<4;j++){g.fillStyle=j%2?'#9ad7ff':'#ffd477';g.fillRect(2,2+j*3,5+((Math.floor(o.t*2)+i+j*2)%4)*4,1);}q.t.needsUpdate=true;q.b.pose({dir:'up',t:o.t+i*2,modo:'digita'});});
  const g=E.tela.image.getContext('2d');g.fillStyle='#252d49';g.fillRect(0,0,32,20);if(o.aberto==='monitor'||o.alvo==='monitor'){g.fillStyle='#46516f';g.fillRect(0,0,32,3);g.fillStyle='#fff5df';g.fillRect(3,6,16,2);g.fillRect(3,10,22,2);g.fillStyle='#f49a70';g.fillRect(3,14,12,2);}E.tela.needsUpdate=true;
  const b=quem(o.cor,'atlas');if(b.g.parent!==S)S.add(b.g);b.g.position.set(4.1,0,2.47);b.pose({dir:'up',t:o.t,modo:'digita'});E.chefe.g.visible=!o.semChefe;E.chefe.pose({dir:'left',t:o.t,fala:o.fala});}};};
