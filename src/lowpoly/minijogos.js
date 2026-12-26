// Minigames da cidade em low poly. As regras e os cliques continuam em town.js: 1 unidade = 100 px da tela de 760 x 420,
// e tudo que fica no plano z = 0 cai no mesmo lugar em que o jogo já contava.
import {T,mesh,box,group,tex,headphones,U} from './cena.js';
import {tb,basic,tom,mt,tm,R} from './quarto.js';
import {cb,cl,bl,cena,quem} from './salas.js';
import {M} from './cidade.js';
const X=x=>x/100,Y=y=>(420-y)/100,cam=new T.PerspectiveCamera(22,1,.5,90),D=10.8;
// câmera de frente com o centro óptico deslocado (dx, dy): mostra o chão e os lados sem entortar o plano z = 0
function olho(cx,cy,w,h,dx=0,dy=0,lado=0){const n=.5,k=n/D;if(lado)cam.position.set(lado+D,cy+dy,cx-dx);else cam.position.set(cx+dx,cy+dy,D);cam.rotation.set(0,lado?Math.PI/2:0,0);cam.updateMatrixWorld();cam.projectionMatrix.makePerspective((-w/2-dx)*k,(w/2-dx)*k,(h/2-dy)*k,(-h/2-dy)*k,n,90);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();}
// a cena enche a janela inteira; a tela de 760 x 420 do jogo fica por cima e só mostra textos e botões
let W=1520,H=840,s=2,ox=0,oy=0;
function tela(x,S,f){const r=x.canvas.getBoundingClientRect();W=innerWidth;H=innerHeight;s=r.width/760;ox=r.left;oy=r.top;U.ps.value=1;U.res.value.set(W/2,H/2);if(R.domElement.width!==W||R.domElement.height!==H)R.setSize(W,H,false);f();R.render(S,cam);}
const meio=()=>[(W/2-ox)/s/100,(420-(H/2-oy)/s)/100],olhar=(dx,dy)=>{const[a,b]=meio();olho(a,b,W/s/100,H/s/100,3.8+dx-a,2.1+dy-b);};
const cola=x=>{const f=document.getElementById('tw-mini-fd'),g=f.getContext('2d');if(f.width!==W||f.height!==H){f.width=W;f.height=H;}g.drawImage(R.domElement,0,0);x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,760,420);return g;};
const disco=(x,y,z,r,h,c,n=12,o={})=>mesh(new T.CylinderGeometry(r,r,h,n).rotateX(Math.PI/2),c,x,y,z,{ao:.1,...o});
const ico=(r,c,n=1,o={})=>mesh(new T.IcosahedronGeometry(r,n),c,0,0,0,{ao:.25,...o});
const anel=(r,g,c)=>mesh(new T.TorusGeometry(r,g,4,14),c,0,0,0,{ao:0,mat:basic(null,{color:c})});
const sombraM=basic(null,{color:'#20100c',transparent:true,opacity:.35,depthWrite:false}),sombra=(r,n=10)=>new T.Mesh(new T.CircleGeometry(r,n),sombraM);

/* ---------- sinuca ---------- */
let SI=null;
function salao(b){const S=cena('#2a1a14'),E={S};S.userData.luz.hemi.intensity=2;S.userData.luz.sol.intensity=1.5;S.userData.luz.sol.position.set(-3,5,9);
 S.add(tb(-3,-3,-1.7,14,11,.1,'wood',{c:'#a88478',k:.7}));for(const[a,c]of[[0,'#6b2f3c'],[.16,'#c98f4a'],[.24,'#7d3745']])S.add(cb(2.45+a,-.1+a,-1.6+a*.1,9-a*2,4.5-a*2,.04,c));
 const x=X(b.x),w=X(b.w),h=X(b.h),y=Y(b.y+b.h),r=.24,md=(a,c,d,e)=>S.add(tb(a,c,-.75,d,e,.93,'wood',{c:'#e8a878',k:1.4}));
 S.add(cb(x-.08,y-.08,-.5,w+.16,h+.16,.5,'#2f8f5a',{ao:0}));md(x-r,y-r,w+r*2,r-.07);md(x-r,y+h+.07,w+r*2,r-.07);md(x-r,y-.1,r-.07,h+.2);md(x+w+.07,y-.1,r-.07,h+.2);
 for(const q of[[x-.08,y+.12,.08,h/2-.24],[x-.08,y+h/2+.12,.08,h/2-.24],[x+w,y+.12,.08,h/2-.24],[x+w,y+h/2+.12,.08,h/2-.24]])S.add(cb(q[0],q[1],0,q[2],q[3],.12,'#23704a'));for(const q of[y-.08,y+h])S.add(cb(x+.12,q,0,w-.24,.08,.12,'#23704a'));
 for(const p of[.25,.5,.75])for(const q of[y-.17,y+h+.13])S.add(box(x+w*p-.02,q,.17,.04,.04,.03,'#fff0c4',{ao:0}));for(const p of[.125,.375,.625,.875])for(const q of[x-.17,x+w+.13])S.add(box(q,y+h*p-.02,.17,.04,.04,.03,'#fff0c4',{ao:0}));
 S.add(box(x,y+h/2-.01,0,w,.02,.006,'#6cc48c',{ao:0}));for(const p of b.pockets)S.add(disco(X(p[0]),Y(p[1]),.09,.19,.2,'#c79a56'),disco(X(p[0]),Y(p[1]),.1,.145,.2,'#120a08',12,{ao:0}));
 // quadro de giz, tábua do recado e a bola do efeito
 S.add(tb(.24,Y(236),-.14,2.36,2.06,.1,'wood',{c:'#d89868',k:1.6}),cb(.3,Y(230),-.06,2.24,1.94,.06,'#2c4a3a',{ao:.06}),cb(.3,Y(240),-.05,2.24,.06,.16,'#8d5a3a'),cb(.7,Y(234),.02,.2,.04,.05,'#fff5df'),cb(1,Y(234),.02,.14,.04,.05,'#f2b3c0'));
 S.add(tb(.24,Y(312),-.1,2.36,.62,.1,'wood',{c:'#8a5a48',k:1.6}));for(const a of[.3,2.5])S.add(disco(a,Y(260),0,.025,.03,'#c79a56',6));
 E.ef=group(X(b.spin.x),Y(b.spin.y),0,ico(X(b.spin.r)*.985,'#fff8ea',2),disco(0,0,-.35,X(b.spin.r)+.08,.12,'#7e4a30',16));S.add(E.ef);E.pt=ico(.08,'#e2453f',1);E.ef.add(E.pt);
 E.b=b.balls.map(q=>{const m=ico(X(b.br)*1.04,{cue:'#fffdf4',blue:'#3f7ae0',red:'#e2453f'}[q.k],2),g=mesh(new T.IcosahedronGeometry(.024,0),q.k==='cue'?'#e2453f':'#fff5df',0,0,X(b.br),{ao:0}),s=sombra(X(b.br)*1.2),a=anel(.13,.014,'#ffe46b');m.add(g);S.add(m,s,a);return{m,s,a};});
 const tc=E.taco=new T.Group(),seg=(a,l,r1,r2,c)=>tc.add(mesh(new T.CylinderGeometry(r1,r2,l,6).rotateZ(Math.PI/2),c,a+l/2,0,0,{ao:0}));seg(0,.03,.018,.018,'#3d8bd0');seg(.03,.05,.02,.02,'#fffbf0');seg(.08,.9,.027,.02,'#e9c48c');seg(.98,.04,.03,.03,'#e2c26a');seg(1.02,.75,.036,.03,'#5e2f22');S.add(tc);
 E.mira=[...Array(6)].map(()=>{const m=disco(0,0,.02,.016,.02,'#eafff2',6,{ao:0,mat:basic(null,{color:'#eafff2'})});S.add(m);return m;});E.cont=anel(X(b.br),.008,'#ffffff');S.add(E.cont);
 E.forca=[...Array(23)].map((_,k)=>{const m=box(X(562+k*6),Y(254),-.02,.05,.12,.1,k<10?'#4fbf8a':k<17?'#f2a93b':'#e46d6d',{ao:0});S.add(m);return m;});E.caixa=cb(5.6,Y(256),-.1,1.44,.16,.08,'#2b1810');S.add(E.caixa);
 const f=(q)=>basic(tex(16,16,g=>{g.fillStyle='#ffd866';g.fillRect(0,0,16,16);g.fillStyle='#9a701c';q(g);})),ca=f(g=>{g.fillRect(4,5,2,2);g.fillRect(10,5,2,2);g.fillRect(4,10,8,2);g.fillRect(3,9,1,1);g.fillRect(12,9,1,1);}),co=f(g=>{g.fillRect(4,10,8,2);g.fillRect(4,5,2,5);g.fillRect(10,5,2,5);g.fillRect(7,4,2,6);});
 E.moeda=group(0,0,0,disco(0,0,0,.25,.06,'#e0ac34',14));for(const[t,s]of[[ca,1],[co,-1]]){const p=new T.Mesh(new T.CircleGeometry(.21,14),t);p.position.z=s*.033;if(s<0)p.rotation.x=Math.PI;E.moeda.add(p);}S.add(E.moeda);return E;}
function sinuca(x,b){const E=SI&&SI.dono===b.balls?SI:(SI=Object.assign(salao(b),{dono:b.balls}));
 tela(x,E.S,()=>{olhar(.6,-1.6);const st=b.st;b.balls.forEach((q,i)=>{const e=E.b[i],r=X(b.br);e.m.visible=e.s.visible=!q.out;e.a.visible=!q.out&&b.escolhe(q);const nx=X(q.x),ny=Y(q.y),dx=nx-(e.x??nx),dy=ny-(e.y??ny),d=Math.hypot(dx,dy);e.x=nx;e.y=ny;if(d>1e-4&&d<.6)e.m.rotateOnWorldAxis(new T.Vector3(-dy/d,dx/d,0),d/r);e.m.position.set(nx,ny,r);e.s.position.set(nx+.03,ny-.035,.008);e.a.position.set(nx,ny,.03);e.a.scale.setScalar(1+Math.sin(b.t*6)*.12);});
  const c=b.balls[0];E.taco.visible=b.minha;E.cont.visible=false;E.mira.forEach(m=>m.visible=false);
  if(b.minha){const a=b.ang,bk=X(18+st.power*45);E.taco.position.set(X(c.x)-Math.cos(a)*bk,Y(c.y)+Math.sin(a)*bk,.1);E.taco.rotation.set(0,0,Math.PI-a);E.taco.rotateY(-.09);
   for(let n=0,k=14;n<6&&k<b.len;n++,k+=10){const m=E.mira[n];m.visible=true;m.position.set(X(c.x+Math.cos(a)*k),Y(c.y+Math.sin(a)*k),.02);}if(b.hit&&b.len<=64){E.cont.visible=true;E.cont.position.set(X(b.hit.gx),Y(b.hit.gy),.04);}}
  const r=X(b.spin.r),px=st.spin.x*r,py=st.spin.y*r;E.pt.position.set(px,py,Math.sqrt(Math.max(0,r*r-px*px-py*py))*.96);
  E.caixa.visible=st.charging;E.forca.forEach((m,k)=>m.visible=st.charging&&k<Math.floor(140*st.power/6));
  const g=st.coin.pick&&(st.turn==='coin'||st.coinShow>0);E.moeda.visible=!!g;if(g){const t=st.coin.t,gira=st.turn==='coin';E.moeda.position.set(X(b.x+b.w/2),Y(b.y+b.h/2),.4+(gira?Math.sin(Math.min(1,t/80)*Math.PI)*2.2:0));E.moeda.rotation.set(gira?t*.32:st.coin.result==='cara'?0:Math.PI,0,0);}
 });cola(x);}

/* ---------- vôlei na praia ---------- */
let VO=null;
function praia(b){const S=cena('#8fd6f5'),E={S},c=document.createElement('canvas');c.width=1;c.height=32;E.ceu=new T.CanvasTexture(c);E.ceu.colorSpace=T.SRGBColorSpace;const ce=new T.Mesh(new T.PlaneGeometry(120,16),basic(E.ceu));ce.position.set(4,8.5,-40);S.add(ce);const F=Y(b.floor);
 S.add(cb(-60,F-.62,-60,130,.5,56,'#2fb9d0',{ao:0}));for(let i=0;i<44;i++)S.add(box(-14+(i*7.77)%36,F-.12,-5-(i*3.31)%26,.5+i%4*.3,.01,.05,i%3?'#7fe0ea':'#e8fbfb',{ao:0}));
 S.add(tb(-12,F-.7,-3.6,32,.7,9,'liso',{c:'#f3dca6',ao:.05}),cb(-12,F-.7,-4.1,32,.62,.5,'#d9bd84'),box(-12,F-.09,-4.35,32,.02,.3,'#f2ffff',{ao:0}));for(let i=0;i<60;i++)S.add(box((i*.61803%1)*8.6-.5,F+.001,-3+(i*.754877%1)*4.6,.05,.012,.03,i%3?'#e2c488':'#fff0c8',{ao:0}));
 const W=group(0,F,0);W.scale.setScalar(.42);S.add(W);M.palm(W,-1.5,-8.6);M.palm(W,2.2,-9.3);M.palm(W,17.4,-8.8);M.guardaSol(W,5.2,-8.3,'#e2578c');M.guardaSol(W,13.6,-8.2,'#2fa7c0');M.salvaVidas&&M.salvaVidas(W,9.6,-9);
 E.barco=group(1.4,F-.05,-17,cb(-.9,0,-.25,1.8,.32,.5,'#e2503f'),cl(0,.3,0,.04,.04,1.7,5,'#c07a4a'),mesh(new T.ConeGeometry(.62,1.3,3),'#fff5df',.35,1.15,0,{r:[0,.5,0]}));S.add(E.barco);
 const L=(x,z,w,d)=>S.add(box(x,F,z,w,.012,d,'#ffffff',{ao:0})),a=X(b.cl),e=X(b.cr);L(a,-1.05,e-a,.05);L(a,1,e-a,.05);L(a,-1.05,.05,2.1);L(e-.05,-1.05,.05,2.1);
 const n=X(b.net),tp=Y(b.top);for(const z of[-1.15,1.15])S.add(cl(n,F,z,.045,.055,tp-F+.18,6,'#e2578c'),bl(n,tp+.2,z,.07,'#ffd84a'));for(let y=0;y<=6;y++)S.add(box(n-.008,tp-.66+y*.11,-1.13,.016,y===6?.06:.014,2.26,y===0?'#e2578c':'#ffffff',{ao:0}));for(let z=0;z<=16;z++)S.add(box(n-.006,tp-.66,-1.12+z*.139,.012,.66,.012,'#ffffff',{ao:0}));
 E.sol=ico(1.1,'#fff2b0',1,{mat:basic(null,{color:'#fff2b0'}),cast:false});S.add(E.sol);E.est=group(0,0,0);for(let i=0;i<40;i++)E.est.add(box(-14+(i*.618%1)*34,8+(i*.7549%1)*7,-38,.07,.07,.02,'#ffffff',{ao:0,mat:basic(null,{color:'#ffffff'})}));S.add(E.est);
 const bt=tex(32,16,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,32,16);for(let i=0;i<4;i++){g.fillStyle=i%2?'#f4ab2d':'#3d8bf5';g.fillRect(i*8,i%2?3:8,5,5);}});E.bola=group(0,0,0,new T.Mesh(new T.IcosahedronGeometry(.115,2),basic(bt)));S.add(E.bola);
 E.ras=[.08,.06,.045].map(r=>{const m=new T.Mesh(new T.IcosahedronGeometry(r,1),basic(null,{color:'#ffffff',transparent:true,opacity:.5}));S.add(m);return m;});
 const so=r=>{const m=sombra(r,12);m.rotation.x=-Math.PI/2;S.add(m);return m;};E.sb=so(.12);E.sp=b.P.map(()=>so(.2));E.alvo=['#e8483f','#ffffff'].map(k=>{const m=anel(.2,.02,k);m.rotation.x=-Math.PI/2;S.add(m);return m;});
 E.med=group(0,0,0,cb(-.05,-.05,-.05,.22,1.2,.05,'#252d49'),box(0,0,0,.12,.55,.04,'#e46d6d',{ao:0}),box(0,.55,0,.12,.22,.04,'#ffd84a',{ao:0}),box(0,.77,0,.12,.165,.04,'#3d8bf5',{ao:0}),box(0,.935,0,.12,.165,.04,'#ffd84a',{ao:0}));E.nob=ico(.09,'#fffdf5',1);E.med.add(E.nob);S.add(E.med);return E;}
function volei(x,b){const E=VO&&VO.dono===b.P?VO:(VO=Object.assign(praia(b),{dono:b.P})),F=Y(b.floor);
 tela(x,E.S,()=>{const dx=-2.4,dy=1.3;olhar(dx,dy);const g=E.ceu.image.getContext('2d'),q=g.createLinearGradient(0,4,0,30);q.addColorStop(0,b.sky[0]);q.addColorStop(1,b.sky[1]);g.fillStyle=q;g.fillRect(0,0,1,32);E.ceu.needsUpdate=true;
  const l=E.S.userData.luz,N=b.night;l.hemi.color.set('#eef6ff').lerp(new T.Color('#6a78d0'),N);l.hemi.groundColor.set('#d8b98a').lerp(new T.Color('#3a3560'),N);l.hemi.intensity=1.8-N*.6;l.sol.intensity=2*(1-N)+.6*N;l.sol.color.set('#fff0cf').lerp(new T.Color('#ff9a55'),b.dusk*(1-N)).lerp(new T.Color('#9fb0ff'),N);
  const longe=(px,py,z)=>{const k=(D-z)/D,cx=3.8+dx,cy=2.1+dy;return[cx+(X(px)-cx)*k,cy+(Y(py)-cy)*k,z];};E.sol.position.set(...longe(b.sol[0],b.sol[1],-36));E.sol.material.color.set(N<.7?b.sol[2]:'#fff6d8');E.sol.scale.setScalar(N<.7?1:.75);E.est.visible=N>.3;E.barco.position.x=-7+(b.t*.25)%24;E.barco.rotation.z=Math.sin(b.t)*.04;
  b.P.forEach((p,i)=>{const k=quem(p.k,'volei'+p.id),j=b.alt(p),alto=j>4;if(k.g.parent!==E.S)E.S.add(k.g);const z=p.id==='mate'||p.id==='op2'?-.4:.1;k.g.scale.setScalar(.4);k.g.position.set(X(p.x),F+X(j),z);k.pose({dir:p.team?'left':'right',move:p.moving&&!alto,noAr:alto,t:p.walk/40,bracos:alto?2.9:p.hit>0?1.9:0});E.sp[i].position.set(X(p.x),F+.015,z);E.sp[i].scale.setScalar(1-Math.min(.5,j/160));});
  const v=b.bola;E.bola.visible=!!v;E.sb.visible=!!v;if(v){E.bola.position.set(X(v[0]),Y(v[1]),0);E.bola.rotation.set(b.spin*.6,b.spin*.4,-b.spin);E.sb.position.set(X(v[0]),F+.016,0);E.sb.scale.setScalar(1-Math.min(.6,(b.floor-v[1])/400));}
  E.ras.forEach((m,i)=>{m.visible=!!b.rastro;if(b.rastro)m.position.set(X(v[0]-b.rastro[0]*(i+1)*1.6),Y(v[1]-b.rastro[1]*(i+1)*1.6),0);});E.alvo.forEach((m,i)=>{m.visible=b.cai!=null&&(b.cai[1]===0)===(i===0);if(m.visible){m.position.set(X(b.cai[0]),F+.03,0);m.scale.setScalar(1+Math.sin(b.t*7)*.08);}});
  E.med.visible=!!b.saque;if(b.saque){E.med.position.set(X(b.saque[0]),Y(b.saque[1]+110),.1);E.nob.position.set(.06,1.1*b.saque[2],.06);}});cola(x);}

/* ---------- garrinha ---------- */
let GA=null;const GX=x=>.4+x*3.48,GZ=z=>-.14-z*1.5,PISO=1.24,TR=3.7;
function premio(id,c){const g=new T.Group();
 if(id==='chaveiro'){g.add(cb(-.7,-.7,-.7,1.4,1.4,1.4,'#fff5df'));for(const[a,b]of[[0,0],[-.38,.38],[.38,-.38]])g.add(box(a-.13,b-.13,.68,.26,.26,.06,'#d6534f',{ao:0}),box(.68,a-.13,b-.13,.06,.26,.26,'#d6534f',{ao:0}));g.add(box(-.13,.68,-.13,.26,.06,.26,'#d6534f',{ao:0}),mesh(new T.TorusGeometry(.32,.08,4,8),'#c99b4b',0,1,0));}
 else if(id==='gato'){g.add(bl(0,-.25,0,.75,c,[1,.9,.85]),bl(0,.5,.12,.58,c),bl(0,-.25,.5,.42,'#d5d9d8',[1,1.1,.5]),bl(0,.36,.62,.16,'#f3e3bd',[1.3,.8,.7]),bl(.7,-.4,-.2,.2,c,[1.8,.8,.8]));for(const s of[-1,1])g.add(mesh(new T.ConeGeometry(.2,.42,4),c,s*.34,1.05,.08),box(s*.22-.06,.5,.62,.12,.15,.06,'#151b30',{ao:0}));}
 else if(id==='pato')g.add(bl(0,-.25,0,.8,c,[1.1,.75,.9]),bl(.1,.5,.2,.5,c),cb(-.12,.32,.62,.44,.16,.35,'#f0762d'),box(-.15,.6,.6,.12,.14,.08,'#151b30',{ao:0}),box(.25,.6,.6,.12,.14,.08,'#151b30',{ao:0}),bl(-.75,-.05,-.2,.28,c));
 else if(id==='fone'){const h=headphones('#2d3653',c);h.scale.setScalar(.95);g.add(h);}
 else{g.add(cb(-.6,-.8,-.42,1.2,.95,.84,c),cb(-.45,.2,-.36,.9,.68,.72,tom(c,1.2)),cl(0,.88,0,.04,.04,.3,5,'#505c60'),bl(0,1.22,0,.12,'#e36c3e'),cb(-.3,-.55,.42,.6,.4,.04,'#252d49'));for(const s of[-1,1])g.add(box(s*.22-.1,.45,.35,.2,.2,.06,'#83d8f0',{ao:0}),cb(s*.76-.13,-.65,-.13,.26,.7,.26,'#505c60'));}
 return g;}
function maquina(b){const S=cena('#efe0c2'),E={S};S.userData.luz.hemi.intensity=2.5;const p='#ff6b9a',pe='#c93f73',a=.24,e=4.04,zf=-1.86;
 // 2.55 · a mesma parede creme, rodapé lilás e piso xadrez da galeria
 const pi=tex(64,64,g=>{g.fillStyle='#e9dabb';g.fillRect(0,0,64,64);g.fillStyle='#82beb9';g.fillRect(0,0,32,32);g.fillRect(32,32,32,32);});const pq=new T.Mesh(new T.PlaneGeometry(16,8),tm(pi,{vc:false}));pi.repeat.set(4,2);pq.rotation.x=-Math.PI/2;pq.position.set(4,-.1,-1);S.add(pq);
 S.add(tb(-4,-.1,-5.2,16,9,.2,'liso',{c:'#e6d3ae',ao:.12}),cb(-4,-.1,-5,16,.34,.08,'#b87fd0'),tb(-4,-.1,-5.2,.2,9,9,'liso',{c:'#e6d3ae',ao:.12}));
 // corpo, vidro aberto na frente e do lado, letreiro
 S.add(cb(a,-.1,zf-.1,e-a,1.22,-zf+.1,pe),cb(a-.04,1.1,zf-.12,e-a+.08,.12,-zf+.16,'#ff8fb8'),cb(a,1.2,zf-.1,e-a,2.7,.08,'#bfe6f5'),cb(a,1.2,zf,.05,2.7,-zf-.08,'#d5f0fa'),cb(a+.02,1.2,zf,e-a-.04,.04,-zf-.04,'#a9d3ea'),cb(a-.05,3.86,zf-.14,e-a+.1,.36,-zf+.24,p));
 for(const x of[a,e-.09])for(const z of[zf-.04,-.09])S.add(cb(x,1.2,z,.09,2.7,.09,p));
 for(let i=0;i<90;i++){const x=a+.16+(i*.618%1)*3.5,z=-.16-(i*.7549%1)*1.55;if(x<.96&&z>-.66)continue;S.add(mesh(new T.IcosahedronGeometry(.06+i%3*.012,0),['#ffb3c7','#fff2a8','#b6f0c2','#c9b6e4','#9ad7ff'][i%5],x,PISO+.03,z,{ao:.2}));}
 // caixa da saída
 const cx=GX(.15),cz=GZ(.3);S.add(cb(a+.06,1.235,cz,cx-a-.06,.02,-cz-.05,'#1d1934',{ao:0}),cb(cx,1.2,cz,.03,.34,-cz-.05,'#ffe46b'),cb(a+.06,1.2,cz-.03,cx-a-.03,.34,.03,'#ffe46b'),cb(.36,.3,-.02,.62,.6,.05,'#8c2a55'),cb(.43,.37,.02,.48,.46,.03,'#1d1934'));
 S.add(cb(a+.09,TR,zf+.05,e-a-.18,.07,.07,'#9aa3b5'),cb(a+.09,TR,-.2,e-a-.18,.07,.07,'#9aa3b5'));
 const m=['#fff7a8','#9c3462'].map(c=>basic(null,{color:c}));E.lz=[];for(let i=0;i<14;i++){const q=new T.Mesh(new T.IcosahedronGeometry(.055,0),m[i%2]);q.position.set(a+.16+i*.267,4.03,.12);S.add(q);E.lz.push(q);}for(let i=0;i<6;i++){const q=new T.Mesh(new T.IcosahedronGeometry(.055,0),m[i%2]);q.position.set(e+.07,4.03,-.15-i*.31);S.add(q);E.lz.push(q);}E.lm=m;
 // painel: relógio, direcional, alavanca e botão
 S.add(cb(1.06,Y(370),-.03,.86,.48,.07,'#252d49'),cb(1.12,Y(366),.02,.74,.36,.03,'#120d24',{ao:0}));E.bt={};for(const[k,[x,y]]of Object.entries(b.bt)){const w=b.bs/100,g=group(X(x),Y(y),0,cb(-w/2,-w/2,-.04,w,w,.14,'#efe8ff'),mesh(new T.CylinderGeometry(.08,.08,.03,3).rotateX(Math.PI/2),'#2d2350',0,0,.11,{ao:0,r:[0,0,{u:Math.PI,l:-Math.PI/2,d:0,r:Math.PI/2}[k]]}));S.add(g);E.bt[k]=g;}
 S.add(disco(X(b.j[0]),Y(b.j[1]),0,.15,.08,'#252d49',10));E.al=group(X(b.j[0]),Y(b.j[1]),.02,mesh(new T.CylinderGeometry(.03,.03,.34,5).rotateX(Math.PI/2),'#9aa3b5',0,0,.17),ico(.085,'#e2453f',1));E.al.children[1].position.z=.36;S.add(E.al);
 S.add(disco(X(b.go[0]),Y(b.go[1]),0,.28,.08,'#8c2a55',14));E.go=['#ffd84a','#6b6080'].map(c=>{const q=disco(X(b.go[0]),Y(b.go[1]),.08,.225,.14,c,14);S.add(q);return q;});
 // carrinho, cabo e garra de três dedos
 E.pt=cb(-.05,TR+.02,zf+.05,.1,.06,-zf-.2,'#6b7488');E.car=group(0,TR,0,cb(-.17,-.05,-.17,.34,.16,.34,'#4b4f63'),cb(-.05,-.09,-.05,.1,.06,.1,'#ffe46b'));E.pen=group(0,TR,0);E.cabo=mesh(new T.CylinderGeometry(.02,.02,1,5).translate(0,-.5,0),'#6b6f7e');
 E.gar=group(0,0,0,cl(0,-.06,0,.13,.16,.13,8,'#d5d9e4'),cl(0,.07,0,.06,.1,.07,6,'#ffe46b'));E.ded=[0,1,2].map(i=>{const q=group(0,-.03,0,cb(-.035,-.24,.0,.07,.26,.05,'#8d95a8')),r=group(0,-.23,.02,cb(-.035,-.2,-.02,.07,.21,.05,'#c9ccd6'));r.rotation.x=.75;q.add(r);const o=group(0,0,0,q);o.rotation.y=i*2.094+.5;q.position.z=.1;E.gar.add(o);return q;});E.pen.add(E.cabo,E.gar);S.add(E.pt,E.car,E.pen);
 E.it=new Map();E.gl=[];return E;}
function garra(x,b){const E=GA&&GA.dono===b.items?GA:(GA=Object.assign(maquina(b),{dono:b.items})),st=b.st,k=b.keys;
 for(const it of b.items)if(!E.it.has(it)){const g=premio(it.t.id,it.t.col),q=group(0,0,0,g);g.scale.setScalar(it.t.r*.0118);g.rotation.y=E.it.size*1.3-.6;E.S.add(q);E.it.set(it,q);}
 tela(x,E.S,()=>{const zc=GZ(st.Z),cx=GX(st.X),L=.4+st.drop*(TR-.4-PISO-.42);E.pt.position.x=cx;E.car.position.set(cx,TR,zc);E.pen.position.set(cx,TR,zc);E.pen.rotation.set(st.az,0,st.ax);E.cabo.scale.y=L;E.gar.position.y=-L;E.ded.forEach(d=>d.rotation.x=-.12-st.open*.55);
  for(const[it,q]of E.it){const r=it.t.r*.0118;q.visible=b.items.includes(it)&&it!==st.won;if(it===st.got){q.position.set(cx+Math.sin(st.ax)*(L+.32),TR-Math.cos(st.ax)*Math.cos(st.az)*(L+.32),zc-Math.sin(st.az)*(L+.32));q.rotation.set(st.az,0,st.ax);}else{q.rotation.set(0,0,0);q.position.set(GX(it.x),PISO+r*.85+it.h*(TR-PISO-.8),GZ(it.z));}}
  E.lz.forEach((q,i)=>q.material=E.lm[(Math.floor(st.lights)+i)%2]);for(const n in E.bt)E.bt[n].position.z=k[n]?-.07:0;E.al.rotation.set(((k.d?1:0)-(k.u?1:0))*.4,((k.r?1:0)-(k.l?1:0))*.4,0);const ok=st.phase==='move'&&st.fichas>0;E.go[0].visible=ok;E.go[1].visible=!ok;
  olhar(-1.2,2.1);R.setScissorTest(false);R.setViewport(0,0,W,H);});
 // a mesma máquina vista pelo lado direito, num quadro à parte
 const cx=ox+600*s,cy=meio()[1],xi=ox+438*s;olho(-.93,cy,2*(W-cx)/s/100,H/s/100,0,4.2-cy,4.04);R.setViewport(2*cx-W,0,2*(W-cx),H);R.setScissor(xi,0,W-xi,H);R.setScissorTest(true);R.render(E.S,cam);R.setScissorTest(false);R.setViewport(0,0,W,H);const g=cola(x);g.fillStyle='#ffe46b';g.fillRect(xi-3*s,0,3*s,H);}
Object.assign(globalThis.LowPoly,{sinuca,volei,garra});
