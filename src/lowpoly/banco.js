// Sala do gerente do banco, vista de quem está sentado na cadeira, e as peças 3D do painel.
import {T,mesh,box,group,ball,tex,U} from './cena.js';
import {tb,paintT,tm,basic,blob,snap,snapR,cam3,poe} from './quarto.js';
import {cb,cl,bl,boneco,cabeca,planta} from './salas.js';
const GER={shirt:'#f3e3bd',hair:'#929c9d',skin:'#c99468',pants:'#2d3653',gravata:'#252d49',style:'liso'};
let B=null;
function sala(){const S=new T.Scene();S.background=new T.Color('#2a1c20');
 const p1=paintT(64,64,'#d9b98a',['#cfae7f','#e2c596']),p2=paintT(32,32,'#3f6b52',['#38614a','#47755b'],g=>{g.fillStyle='#2c4f3c';g.fillRect(0,0,2,32);g.fillStyle='#5c8a6d';g.fillRect(2,0,1,32);});p1.repeat.set(12,4);p2.repeat.set(24,2);
 const pl=(t,y0,y1,z)=>{const m=new T.Mesh(new T.PlaneGeometry(18,y1-y0),tm(t,{vc:false}));m.position.set(0,(y0+y1)/2,z);S.add(m);};pl(p1,1.25,5,-2);pl(p2,-1,1.25,-2);S.add(tb(-9,1.2,-2,18,.12,.1,'dark',{ao:0}));
 // janela com persiana e sol entrando
 S.add(cb(-1.35,1.55,-1.98,2.7,1.75,.05,'#ffd98a',{ao:0}));for(let i=0;i<11;i++)S.add(cb(-1.35,1.6+i*.155,-1.9,2.7,.085,.07,i%2?'#f6e6c2':'#ecd9b0',{ao:0,r:[.35,0,0]}));S.add(tb(-1.5,1.45,-1.95,3,.12,.22,'dark'),tb(-1.5,3.28,-1.95,3,.14,.22,'dark'),tb(-1.5,1.45,-1.95,.13,1.95,.2,'dark'),tb(1.37,1.45,-1.95,.13,1.95,.2,'dark'));
 // cofre com porta redonda
 const cf=group(2.75,.35,-1.75,cb(-.8,-.6,-.2,1.6,2.05,.35,'#5a6480',{ao:.3}),mesh(new T.CylinderGeometry(.66,.7,.24,16).rotateX(Math.PI/2),'#8b95ae',0,.42,.24),mesh(new T.CylinderGeometry(.5,.5,.3,16).rotateX(Math.PI/2),'#a9b3c8',0,.42,.26),mesh(new T.TorusGeometry(.22,.045,5,10),'#f4ab2d',0,.42,.46));for(let i=0;i<8;i++){const a=i*Math.PI/4;cf.add(bl(Math.sin(a)*.58,.42+Math.cos(a)*.58,.37,.06,'#f4ab2d'));}for(let i=0;i<3;i++){const b=box(-.24,-.03,-.03,.48,.06,.06,'#f4ab2d',{ao:0}),q=group(0,.42,.47,b);q.rotation.z=i*Math.PI/3;cf.add(q);}S.add(cf);
 // arquivo com planta e quadro com o nome do banco
 const ar=group(-2.75,-.2,-1.7);for(let i=0;i<3;i++)ar.add(tb(-.6,i*.5,-.2,1.2,.47,.6,'wood'),cb(-.12,.2+i*.5,.42,.24,.06,.05,'#f4ab2d'));S.add(ar);const pt=planta(0,0,'#c9593a',.95,8);pt.position.set(-2.75,1.3,-1.45);S.add(pt);
 const pc=tex(256,64,(g,w,h)=>{g.fillStyle='#1f4a36';g.fillRect(0,0,w,h);g.fillStyle='#f4ab2d';g.fillRect(4,4,w-8,2);g.fillRect(4,h-6,w-8,2);g.fillStyle='#ffe6a6';g.font='15px Oficina,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('BANCO DO BAIRRO',w/2,h/2+1);});const pm=new T.Mesh(new T.PlaneGeometry(2.5,.62),basic(pc));pm.position.set(-3.1,3.05,-1.9);S.add(cb(-4.42,2.68,-2,2.64,.74,.08,'#8a5232'),pm);
 // cadeira do gerente
 S.add(cb(-.58,.7,-.62,1.16,1.35,.2,'#4f7a2c',{b:.06}),cb(-.5,.8,-.44,1,1.12,.06,'#5f8f36'));for(const s of[-1,1])S.add(cb(s*.72-.09,.75,-.55,.18,.5,.6,'#456b26'));
 // mesa larga
 S.add(tb(-5,.8,.45,10,.14,3.9,'wood',{k:.7,ao:.08}),tb(-5,.7,.42,10,.12,.08,'dark'));const fl=cb(-1.75,.941,1.2,3.5,.012,1.75,'#2f6148',{ao:0});S.add(fl,cb(-1.8,.94,1.15,3.6,.008,1.85,'#c98f3a',{ao:0}));
 // luminária verde de banqueiro
 const lu=group(-1.95,.94,.85,cl(0,0,0,.2,.23,.06,8,'#f4ab2d'),cl(0,.06,0,.03,.03,.5,6,'#f4ab2d'),mesh(new T.CylinderGeometry(.15,.21,.72,8,1).rotateZ(Math.PI/2),'#3d8f55',0,.62,0),box(-.33,.46,-.08,.66,.03,.16,'#fff1c4',{ao:0}));S.add(lu);const l=new T.PointLight('#ffd9a0',1.8,3.2,1.2);l.position.set(-1.9,1.35,1.05);S.add(l);
 // plaquinha, papéis e caneca
 S.add(cb(-.5,.94,.62,1,.2,.1,'#8a5232'),cb(-.44,.97,.715,.88,.13,.02,'#ffd866',{ao:0}));for(let i=0;i<5;i++){const q=cb(-.36,0,-.24,.72,.035,.5,i%2?'#fff5df':'#eadfc3',{ao:0}),k=group(1.75,.94+i*.036,.85,q);k.rotation.y=(i%3-1)*.09;S.add(k);}S.add(cl(1.1,.94,.72,.1,.085,.2,8,'#dd5d2d'));
 S.add(new T.HemisphereLight('#fff2dd','#a07a66',1.55));const d=new T.DirectionalLight('#ffdfa8',1.5);d.position.set(-3,5,5);S.add(d);
 const b=boneco(GER,false);b.g.position.set(0,.16,.02);S.add(b.g);
 // rosto do gerente: queixo, costeletas, bigode, sobrancelha e óculos de aro fino
 const hd=b.g.children[b.g.children.length-1].children.find(o=>o.isGroup&&o.children.length>4),ar1='#3a2c30',G='#b9c0c2';hd.add(cb(-.19,-.31,-.24,.38,.2,.36,GER.skin,{b:-.06}),cb(-.16,-.125,-.37,.32,.07,.08,G,{ao:0}),box(-.05,-.055,-.385,.1,.1,.09,'#b98056',{ao:0}));for(const s of[-1,1]){hd.add(cb(s*.29-.04,-.12,-.16,.08,.26,.2,GER.hair),box(s*.12-.075,.1,-.355,.15,.035,.05,G,{ao:0}));const x=s*.125;hd.add(box(x-.095,.065,-.37,.19,.02,.02,ar1,{ao:0}),box(x-.095,-.065,-.37,.19,.02,.02,ar1,{ao:0}),box(x-.095,-.065,-.37,.02,.15,.02,ar1,{ao:0}),box(x+.075,-.065,-.37,.02,.15,.02,ar1,{ao:0}));}hd.add(box(-.03,.02,-.37,.06,.02,.02,ar1,{ao:0}));
 // colete verde com botões
 const tr=b.g.children[b.g.children.length-1];for(const s of[-1,1])tr.add(cb(s*.16-.1,.6,-.262,.2,.6,.06,'#3f6b52',{ao:.1}));for(let i=0;i<3;i++)tr.add(box(.085,.64+i*.14,-.275,.03,.03,.02,'#f4ab2d',{ao:0}));
 const nt=tex(128,24,(g,w,h)=>{g.fillStyle='#ffd866';g.fillRect(0,0,w,h);g.fillStyle='#4b3020';g.font='13px Oficina,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('GERENTE',w/2,h/2+1);}),nm=new T.Mesh(new T.PlaneGeometry(.88,.165),basic(nt));nm.position.set(0,1.045,.74);S.add(nm);const cam=new T.PerspectiveCamera(36,2,.1,40);return {S,b,hd,cam,x:null};}
const EV=[[-1.42,2.12,5.15,-1.42,1.18],[0,2.5,4.75,0,1.02]];
// desenha direto na tela do banco; modo 0 = formulário, 1 = negociação
function banco(t,modo,fala,feliz){if(!B){B=sala();B.cv=document.createElement('canvas');B.cv.id='bk-cv';B.r=new T.WebGLRenderer({canvas:B.cv,antialias:true});B.r.setPixelRatio(1);}
 const w=innerWidth,h=innerHeight;if(B.w!==w||B.h!==h){B.w=w;B.h=h;B.r.setSize(w,h,false);B.cam.aspect=w/h;}
 const e=EV[modo],k=B.x==null?1:.16;B.x=B.x||[...e];B.x.forEach((v,i)=>B.x[i]+=(e[i]-v)*k);const c=B.cam;c.position.set(B.x[0],B.x[1],B.x[2]);c.lookAt(B.x[3],B.x[4],.6);c.updateProjectionMatrix();
 B.b.pose({dir:'down',t,fala,modo:'senta',lift:fala?Math.abs(Math.sin(t*8))*.025:0});B.b.g.rotation.y=Math.PI+(modo?0:.12);B.hd.rotation.x=.02+(fala?Math.sin(t*9)*.05:Math.sin(t*1.3)*.015);if(feliz)B.b.g.position.y=.16+Math.abs(Math.sin(t*5))*.04;else B.b.g.position.y=.16;
 U.ps.value=1;U.res.value.set(w/2,h/2);B.r.render(B.S,c);return B.cv;}
/* ===== peças do painel ===== */
const cil=(r,h,n,c,x=0,y=0,z=0)=>mesh(new T.CylinderGeometry(r,r,h,n).rotateX(Math.PI/2),c,x,y,z,{ao:.15});
const fita=(gs,w,h,cam)=>{const Q=2,c=document.createElement('canvas');c.width=w*Q*gs.length;c.height=h*Q;const x=c.getContext('2d');gs.forEach((g,i)=>{snap(g,w*Q,h*Q,cam);x.drawImage(snapR.domElement,i*w*Q,0);});return c.toDataURL();};
const gira=(n,f)=>fita(Array.from({length:n},(_,i)=>f(i/n)),32,32,cam3(24,0,.5,5.4,1,0));
const registra=k=>{const g=group(0,.27,0,cb(-1.35,-.95,-.7,2.7,.5,1.3,'#7e4a30'),cb(-1.1,-.78,.6+k*.42,2.2,.26,.06,'#e0b070'),cb(-1.25,-.45,-.7,2.5,.32,1.25,'#d6534f'),cb(-1.25,-.13,-.7,2.5,.3,.72,'#d6534f'),cb(-1.5,.17,-.6,3,.74,.42,'#fff5df'),cb(-1.4,.25,-.18,2.8,.58,.04,'#1b2140',{ao:0}));if(k)g.add(cb(-1.1,-.86,.55,2.2,.1,.42,'#4b3020'),cb(-.9,-.76,.62,.6,.05,.3,'#4fa868'),cb(-.1,-.76,.62,.6,.05,.3,'#72c088'));for(let i=0;i<14;i++)g.add(cb(-1+(i%7)*.29,-.13,i<7?.32:.1,.2,.1,.15,i%7===6?'#ffd866':'#fff5df'));g.add(cil(.09,.12,6,'#fff5df',-.25,-.65,.63+k*.42));return g;};
const desperta=()=>{const g=group(0,0,0,cb(-1.55,-.78,-.6,3.1,1.4,1.05,'#dd5d2d',{b:.05}),cb(-1.4,-.62,.43,2.8,1.02,.08,'#b9471f'),cb(-1.3,-.53,.5,2.6,.84,.04,'#1a0f14',{ao:0}),cb(-.55,.62,-.3,1.1,.15,.45,'#fff5df'),cb(-1.25,.62,-.2,.32,.1,.3,'#ffd866'),cb(.93,.62,-.2,.32,.1,.3,'#ffd866'));for(const s of[-1.3,1])g.add(cb(s,-.9,-.3,.3,.14,.6,'#3a4668'));return g;};
const co=()=>{const s=new T.Shape([[0,-.95],[-.95,.1],[-.95,.55],[-.6,.85],[-.25,.85],[0,.55],[.25,.85],[.6,.85],[.95,.55],[.95,.1]].map(p=>new T.Vector2(...p)));return mesh(new T.ExtrudeGeometry(s,{depth:.4,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:1}),'#e2453f',0,0,-.2,{ao:.35});};
const PECAS=[['h-caixa',()=>fita([registra(0),registra(1)],208,132,cam3(24,0,.55,5.4,208/132,0))],['h-hora',()=>fita([desperta()],156,96,cam3(24,0,.75,5.4,156/96,0))],
 ['h-coracao',()=>gira(12,k=>{const g=group(0,0,0,co());g.scale.setScalar(.9);g.rotation.y=Math.sin(k*Math.PI*2)*.6;return g;})],
 ['h-pessoa',()=>gira(12,k=>{const h=cabeca({skin:'#e8b991',hair:'#4b3020',style:'short'});h.scale.setScalar(2.1);h.position.y=.02;const g=group(0,-.1,0,h);g.rotation.y=Math.PI+Math.sin(k*Math.PI*2)*.5;return g;})],
 ['h-cel',()=>{const g=group(0,0,0,cb(-.5,-.9,-.1,1,1.8,.2,'#3a4668'),cb(-.4,-.66,.1,.8,1.36,.03,'#8fd6f5'),box(-.1,-.84,.1,.2,.1,.03,'#fff5df',{ao:0}));g.rotation.set(-.1,-.35,-.12);return snap(g,128,128,cam3(24,0,.5,5.4,1,0));}],
 ['h-tabua',()=>snap(group(0,.1,0,tb(-5.3,-.35,-1.2,10.6,.42,2,'wood',{k:.8}),tb(-4.4,-.95,-1.1,.4,.62,1.5,'dark'),tb(4,-.95,-1.1,.4,.62,1.5,'dark')),500,92,cam3(24,0,1.1,4.9,250/46,0))],
 ['h-aviao',()=>{const f=(p,c)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.computeVertexNormals();return new T.Mesh(g,new T.MeshLambertMaterial({color:c,side:T.DoubleSide,flatShading:true}));},n=[0,0,-1.3],g=group(0,0,0,f([n,[-1,.18,.9],[-.12,.05,.9]],'#fff5df'),f([n,[.12,.05,.9],[1,.18,.9]],'#fffdf5'),f([n,[-.12,.05,.9],[0,-.42,.9]],'#d6c69c'),f([n,[0,-.42,.9],[.12,.05,.9]],'#c9b88c'));g.rotation.set(.55,-.75,-.2);return snap(g,160,128,cam3(24,0,1.6,5.2,1.25,0));}],
 // coisas da mesa do gerente
 ['b-sino',()=>fita([0,1].map(k=>{const s=mesh(new T.SphereGeometry(.8,12,5,0,6.2832,0,1.5708),'#f4ab2d',0,-.35,0,{ao:.3});return group(0,-.1,0,cl(0,-.62,0,.98,1.04,.16,12,'#7e4a30'),cl(0,-.46,0,.86,.9,.1,12,'#c98518'),s,cl(0,.42-k*.1,0,.1,.13,.2,8,'#fff5df'));}),144,120,cam3(24,0,2.2,5.6,1.2,-.1))],
 ['b-pasta',()=>{const g=group(0,-.05,0);for(let i=0;i<6;i++){const c=['#e8b45a','#d99a3a','#f0c678'][i%3],q=group(0,-.4+i*.13,0,cb(-1.15,0,-.8,2.3,.05,1.6,c),cb(-1.08,.05,-.74,2.12,.05,1.46,'#fff5df',{ao:0}),cb(-1+(i%3)*.7,0,.8,.6,.05,.14,c));q.rotation.y=((i*5)%4-1.5)*.05;g.add(q);}g.add(cb(-1.15,.38,-.8,2.3,.06,1.6,'#e8b45a'),box(-.5,.44,-.25,1,.015,.5,'#fff5df',{ao:0}));return snap(g,420,320,cam3(24,0,4,5,420/320,0));}],
 ['b-caneta',()=>{const g=group(0,0,0,cl(0,-1.1,0,.11,.12,1.5,8,'#252d49'),cl(0,.4,0,.13,.12,.7,8,'#2f6148'),cl(0,.34,0,.135,.135,.08,8,'#f4ab2d'),cl(0,-1.34,0,.12,.03,.26,8,'#f4ab2d'),cb(.08,.5,-.04,.07,.6,.08,'#f4ab2d'));g.rotation.z=-1;return snap(g,220,160,cam3(24,0,.3,5.6,220/160,0));}]];
Object.assign(globalThis.LowPoly,{banco});
// o painel aparece cedo: estas peças saem antes das cenas grandes
(function passo(){if(!PECAS.length)return;const[n,f]=PECAS.shift();try{poe(n,f());}catch(e){console.error(e);}setTimeout(passo,60);})();
