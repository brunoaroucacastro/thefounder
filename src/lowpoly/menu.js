// 2.66 · menu inicial: a mesa de verdade do quarto. Depois de zerar, a caixa do pai ocupa o lugar do monitor.
import {T,U,mat,mesh,group,tex} from './cena.js';
import {tb,paintT,tm,basic,A,S,R,monta,solta} from './quarto.js';
import {cb,cl} from './salas.js';
const INK='#2456a8',F=(g,t,x,y,s,c,f='Oficina',a='center')=>{g.font=s+'px '+(f==='G'?'"Nunito Sans"':f);g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';t.split('\n').forEach((l,i)=>g.fillText(l,x,y+i*s*1.35));};
// letra esticada na vertical: a folha deitada achata o desenho
const alto=(g,t,x,y,s,c,k=1.7)=>{g.save();g.translate(x,y);g.scale(1,k);F(g,t,0,0,s,c);g.restore();};
const papel=(g,W,H,c='#fbf6e8',p='#efe6d0')=>{let s=W*7+H;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle=c;g.fillRect(0,0,W,H);g.fillStyle=p;for(let i=0;i<W*H/160;i++)g.fillRect(r()*W|0,r()*H|0,3,1);};
// folha com desenho próprio: deitada na mesa ou em pé
const folha=(w,h,f,o={})=>{const q=o.q||340,t=tex(Math.round(w*q),Math.round(h*q),f),m=new T.Mesh(new T.PlaneGeometry(w,h),o.luz?basic(t):(()=>{const k=tm(t,{vc:false,side:T.DoubleSide});k.color.setScalar(o.br||1.2);return k;})()),g=group(0,0,0,m);if(!o.pe)m.rotation.x=-Math.PI/2;return g;};
const em=(g,x,y,z,ry=0,rx=0,rz=0)=>{g.position.set(x,y,z);g.rotation.set(rx,ry,rz);return g;},Y=.882;
let M=null;
function cria(){const I={};
 I.novo=em(group(0,0,0,folha(.92,.6,(g,W,H)=>{g.fillStyle='#2467b3';g.fillRect(0,0,W,H);g.fillStyle='#4b88c8';for(let i=0;i<W;i+=17)g.fillRect(i,0,1,H);for(let i=0;i<H;i+=17)g.fillRect(0,i,W,1);alto(g,'NOVO JOGO',W/2,H*.83,42,'#fff',1.35);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(W/2,H*.4,40,Math.PI,0);g.stroke();g.strokeRect(W/2-52,H*.4,22,32);g.strokeRect(W/2+30,H*.4,22,32);g.setLineDash([6,6]);g.lineWidth=3;g.strokeRect(W/2-76,H*.08,152,H*.55);},{br:1.9}),(()=>{const c=cl(0,0,0,.035,.035,.6,7,'#e8eef4',{r:[Math.PI/2,0,0]});c.position.set(-.47,.035,0);return c;})()),3.88,Y+.004,1.14,.06);
 I.carregar=em(group(0,0,0,cb(-.42,0,-.22,.84,.05,.46,'#252d49'),em(folha(.8,.42,(g,W,H)=>{papel(g,W,H);g.fillStyle='#d8ccb0';for(let y=26;y<H-64;y+=16)g.fillRect(16,y,W-32,3);g.fillStyle='#252d49';g.fillRect(W/2-2,0,4,H-60);alto(g,'CARREGAR',W/2,H-27,42,'#3a2413',1.45);}),0,.064,.01),cb(.12,.05,-.24,.1,.012,.16,'#dd5d2d')),3.86,Y,.52,.03);
 I.opcoes=em(group(0,0,0,cb(-.22,0,-.33,.44,.05,.66,'#4a5478'),em(folha(.37,.5,(g,W,H)=>{g.fillStyle='#151b30';g.fillRect(0,0,W,H);g.fillStyle='#2f8fb0';g.fillRect(0,0,W,20);g.save();g.translate(W/2,H*.44);g.fillStyle='#fff5df';for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-8,-37,16,18);}g.beginPath();g.arc(0,0,27,0,7);g.fill();g.fillStyle='#151b30';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.restore();F(g,'OPÇÕES',W/2,H-26,33,'#ffd866','G');},{luz:1}),0,.064,-.045),cl(0,.056,.265,.035,.035,.014,8,'#dd5d2d')),6.02,Y,1.1,-.12);
 I.creditos=em(group(0,0,0,cb(-.25,0,-.02,.5,.52,.04,'#7e5536'),em(folha(.43,.31,(g,W,H)=>{g.fillStyle='#8fd0f2';g.fillRect(0,0,W,H*.6);g.fillStyle='#ecd3a2';g.fillRect(0,H*.6,W,H*.4);[['#dd5d2d','#4b3020',.28],['#8969db','#2b2024',.5],['#48b875','#c99b4b',.72]].forEach(([s,h,x])=>{g.fillStyle=s;g.fillRect(W*x-14,H*.58,28,H*.42);g.fillStyle='#d79f78';g.fillRect(W*x-11,H*.38,22,24);g.fillStyle=h;g.fillRect(W*x-13,H*.32,26,11);});},{pe:1,br:1.5}),0,.33,.024),em(folha(.45,.12,(g,W,H)=>{g.fillStyle='#e0b050';g.fillRect(0,0,W,H);F(g,'CRÉDITOS',W/2,H/2+2,29,'#3a2413','G');},{pe:1,br:1.7}),0,.09,.024)),5.8,Y,.34,-.1,-.09);
 // o nome do jogo na tela do monitor
 const nome=folha(1.2,.66,(g,W,H)=>{g.fillStyle='#1c2748';g.fillRect(0,0,W,H);g.fillStyle='#22305a';for(let y=0;y<H;y+=8)g.fillRect(0,y,W,3);F(g,'THE',W/2,H*.27,32,'#ffd477');F(g,'FOUNDER',W/2,H*.52,50,'#fff5df');g.fillStyle='#f4ab2d';g.fillRect(W*.1,H*.72,W*.8,7);},{pe:1,luz:1});nome.position.set(4.8,1.35,.494);
 const mug=cl(6.36,Y,1.32,.1,.09,.2,6,'#dd5d2d');return{I,nome,mug,fixos:group(0,0,0,...Object.values(I),nome,mug)};}
// a caixa de sapato, com o que ele guardou nesta história
function caixa(z){const f=z.f||{},l=z.lemb||[],c='#b9743f',c2='#c98650',W=4.7,D=2,H=1.1,q=100,P=[];const poe=(o,rz=0)=>P.push([o,rz]);
 const g=group(0,0,0,em(group(0,0,0,cb(-2.4,0,-.12,4.8,2.75,.16,c2),cb(-2.5,-.02,-.02,.12,2.8,.3,c),cb(2.38,-.02,-.02,.12,2.8,.3,c),cb(-2.5,2.68,-.02,5,.12,.3,c),em(folha(3.7,1.2,(g,w,h)=>{papel(g,w,h);F(g,'THE',w/2,h*.24,30,INK);F(g,'FOUNDER',w/2,h*.6,50,INK);g.fillStyle=INK;g.fillRect(w*.13,h*.86,w*.74,5);},{pe:1,q:112}),0,1.98,.06)),0,.04,-1.25,0,-.12),
  cb(-W/2,0,-D/2,W,.08,D,'#8a5530'),cb(-W/2,0,-D/2,W,H,.1,c),cb(-W/2,0,D/2-.1,W,H*.72,.1,c2),cb(-W/2,0,-D/2,.1,H,D,c),cb(W/2-.1,0,-D/2,.1,H,D,c),em(folha(1.5,.4,(g,w,h)=>{papel(g,w,h);F(g,'NÃO JOGAR FORA',w/2,h/2,30,INK,'G');},{pe:1,q:150}),-1.25,.4,D/2+.012));
 // a embalagem do primeiro produto, amassada
 const kx=group(0,0,0,cb(-.5,0,-.35,1,1.05,.7,'#8a6aa5',{b:.07}),em(folha(.8,.8,(g,w,h)=>{g.fillStyle='#fff5df';g.fillRect(0,0,w,h);g.strokeStyle='#dd5d2d';g.lineWidth=9;g.beginPath();g.arc(w/2,h*.45,24,Math.PI,0);g.stroke();g.fillStyle='#dd5d2d';g.fillRect(w/2-34,h*.45,18,28);g.fillRect(w/2+16,h*.45,18,28);},{pe:1,q}),0,.52,.355));g.add(em(kx,-1.65,.42,.1,.15,0,.07));
 poe(folha(1.05,1.3,(g,w,h)=>{papel(g,w,h,'#ece3cc','#dccfb0');F(g,'O BAIRRO',w/2,15,11,'#3a2a24');g.fillRect(8,26,w-16,3);g.fillStyle='#8c8371';g.fillRect(10,36,w-20,44);g.fillStyle='#5f5849';g.fillRect(w/2-13,46,26,34);g.fillStyle='#a79d88';for(let i=0;i<5;i++)g.fillRect(10,90+i*8,(w-20)*(i%3===2?.7:1),4);},{pe:1,q}),.06);
 if(l.includes('foto_volei'))poe(folha(.9,.95,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.fillStyle='#8fd0f2';g.fillRect(8,8,w-16,44);g.fillStyle='#3983a3';g.fillRect(8,42,w-16,10);g.fillStyle='#ecd3a2';g.fillRect(8,52,w-16,34);g.fillStyle='#4b3020';g.fillRect(w/2-9,28,18,8);g.fillStyle='#d79f78';g.fillRect(w/2-7,36,14,13);g.fillStyle='#fff5df';g.fillRect(w/2-11,49,22,22);g.fillStyle='#4b3020';g.fillRect(w/2+14,62,11,7);},{pe:1,q}),-.07);
 if(f.th_tinta)poe(folha(.9,.95,(g,w,h)=>{papel(g,w,h,'#ffffff','#e9eef0');F(g,'arroz\nbom',w/2,h*.34,24,INK,'G');},{pe:1,q}),.08);
 if(f.ni_fim)poe(folha(.85,.8,(g,w,h)=>{papel(g,w,h,'#5fb08d','#54a381');F(g,'NINA',w/2,h*.4,15,'#fff5df');},{pe:1,q}),-.09);
 if(f.br_fim)poe(folha(.9,.9,(g,w,h)=>{papel(g,w,h,'#ffe27a','#f3d264');F(g,'reserva',w/2,h*.36,22,'#3a2413','G');},{pe:1,q}),.05);
 poe(folha(1,1.35,(g,w,h)=>{papel(g,w,h,'#fffdf4','#f1ead6');g.fillStyle=INK;let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let y=16;y<h-20;y+=13)for(let x=12;x<w-16;){const a=7+r()*18;g.fillRect(x,y+(r()*3|0),Math.min(a,w-12-x),3);x+=a+6;}},{pe:1,q}),-.04);
 P.forEach(([o,rz],i)=>g.add(em(o,-.7+i*(2.55/Math.max(1,P.length-1)),.98+(i%2)*.1,-.45+(i%3)*.28,0,-.2,rz)));
 // crachá de estagiário, pendurado na beirada
 g.add(em(folha(.62,.8,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.fillStyle='#dd5d2d';g.fillRect(0,0,w,20);F(g,'ATLAS',w/2,11,9,'#fff');g.fillStyle='#f0c9a4';g.fillRect(w/2-14,28,28,28);g.fillStyle='#4b3020';g.fillRect(w/2-16,24,32,10);g.fillStyle='#a79d88';g.fillRect(12,62,w-24,4);},{pe:1,q}),1.45,.3,D/2+.05,0,0,-.05),em(cb(-.03,0,0,.06,.36,.04,'#dd5d2d'),1.3,.6,D/2+.02,0,0,-.22),em(cb(-.03,0,0,.06,.36,.04,'#dd5d2d'),1.6,.6,D/2+.02,0,0,.22));
 g.scale.setScalar(.255);return em(g,4.92,Y,.46);}
/* ---------- contorno, câmera e clique ---------- */
const hull=mat({basic:true,vc:false,color:'#ffd866',side:T.BackSide}),hp=mat({basic:true,vc:false,color:'#ffd866',side:T.DoubleSide});
function contorno(o,e){let plano=false;const L=[];o.traverse(m=>{if(m.isMesh)L.push(m);});for(const m of L){const g=m.geometry;if(g.type==='PlaneGeometry'){if(o.children[0]!==m.parent)continue;const p=g.parameters,q=new T.Mesh(new T.PlaneGeometry(p.width+e,p.height+e),hp);q.position.z=-.002;q.userData.hl=1;q.visible=false;m.add(q);continue;}g.computeBoundingBox();const b=g.boundingBox,s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),h=new T.Mesh(g,hull),f=['x','y','z'].map(k=>1+e/s[k]);h.scale.set(...f);h.position.set(c.x*(1-f[0]),c.y*(1-f[1]),c.z*(1-f[2]));h.userData.hl=1;h.visible=false;m.add(h);}o.userData.y=o.position.y;}
const cam=new T.PerspectiveCamera(30,16/9,.8,40),olho=new T.Vector3(4.86,2.95,4.95),mira=new T.Vector3(4.86,1.2,.5),cp=olho.clone(),cm=mira.clone(),po=new T.Vector3(),p2=new T.Vector3(),ray=new T.Raycaster(),v2=new T.Vector2();
const CEU={t:0,sky:{top:'#2a3266',bot:'#e08a62',bld:'#39406c',lit:.72},hour:18.6,clock:18.6,curtain:0,who:{modo:'fora'},cor:{shirt:'#d9864f',hair:'#6a4030',skin:'#e0a27c'},caixas:0,phone:1};
let cx=null,cxId='';const itens=z=>z?{...M.I,pai:cx}:M.I;
// o = {t, zerou, hover, alvo, mx, my}
function menu(cv,o){const w=cv.width,h=cv.height;if(!w||!h)return;if(!M){M=cria();for(const k in M.I)contorno(M.I[k],.035);S.add(M.fixos);}
 if(o.zerou){const id=JSON.stringify(o.zerou);if(id!==cxId){cxId=id;cx?.removeFromParent();cx=caixa(o.zerou);contorno(cx,.11);S.add(cx);}}
 solta();monta({...CEU,t:o.t});const esconde=[A.chair,A.who,A.dorm,A.fone,A.caneca,A.nota,...(o.zerou?[A.moni]:[])],era=esconde.map(q=>q.visible);esconde.forEach(q=>q.visible=false);M.fixos.visible=true;M.nome.visible=!o.zerou;if(cx)cx.visible=!!o.zerou;A.garl.visible=true;
 const L=itens(o.zerou);for(const k in L){const q=L[k],on=o.hover===k&&!o.alvo;q.position.y+=(q.userData.y+(on&&k!=='pai'?.05:0)-q.position.y)*.3;q.traverse(m=>{if(m.userData.hl)m.visible=on;});}
 const larg=Math.max(1,(16/9)/(w/h));if(o.alvo&&L[o.alvo]){L[o.alvo].getWorldPosition(po);po.y+=.12;po.x+=.62;p2.copy(po).add(v3.set(0,1.05,2.35));}else{po.copy(mira);p2.copy(olho).sub(mira).multiplyScalar(larg).add(mira);p2.x+=(o.mx||0)*.12;p2.y+=(o.my||0)*.06;}
 cp.lerp(p2,.1);cm.lerp(po,.1);cam.aspect=w/h;cam.position.copy(cp);cam.lookAt(cm);cam.updateProjectionMatrix();cam.updateMatrixWorld();if(R.domElement.width!==w||R.domElement.height!==h)R.setSize(w,h,false);U.ps.value=1;U.res.value.set(w/2,h/2);R.render(S,cam);cv.getContext('2d').drawImage(R.domElement,0,0);
 esconde.forEach((q,i)=>q.visible=era[i]);M.fixos.visible=false;if(cx)cx.visible=false;}
const v3=new T.Vector3();
function menuEm(x,y,z){if(!M)return null;ray.setFromCamera(v2.set(x,y),cam);const L=itens(z);let r=null,d=1e9;for(const k in L){if(!L[k])continue;const q=ray.intersectObject(L[k],true).find(i=>!i.object.userData.hl);if(q&&q.distance<d){d=q.distance;r=k;}}return r;}
// fim do menu: tira as peças da cena para o quarto do jogo ficar igual ao de sempre
function menuFim(){M?.fixos.removeFromParent();cx?.removeFromParent();M=cx=null;cxId='';}
Object.assign(globalThis.LowPoly,{menu,menuEm,menuFim});
