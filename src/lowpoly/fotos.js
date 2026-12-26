// Cenas paradas que viram imagem: monitor, quadro branco, mesa do caderno, rostos e ícones de produto.
import {T,mesh,box,ball,group,tex,setPs,U} from './cena.js';
import {tb,paintT,TX,tm,basic,blob,pl,tom,cam3,snap,snapR,poe} from './quarto.js';
import {cb,cl,bl,cabeca,boneco,produto,CHEFE,quadro} from './salas.js';
let F=null;
// câmera de frente: no plano z=0, 1 unidade = 100 px da imagem de w x h
function foto(S,w,h,q=1,lado=0){if(!F){F=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false,alpha:true});F.setPixelRatio(1);}
 const c=new T.PerspectiveCamera(22,(w+lado*2)/h,.1,90);c.position.set(w/200,h/200,h/200/Math.tan(11*Math.PI/180));c.lookAt(w/200,h/200,0);S.add(new T.HemisphereLight('#fff6ea','#b08a70',1.7));const d=new T.DirectionalLight('#ffe9cc',1.7);d.position.set(-4,7,8);S.add(d);
 U.ps.value=1;const wl=w+lado*2;U.res.value.set(wl*q/2,h*q/2);F.setSize(wl*q,h*q,false);F.setClearColor(0,0);F.render(S,c);return F.domElement.toDataURL('image/webp',.92);}
const parede=(S,w,h,y)=>{const a=paintT(64,64,'#d6bd95',['#cdb288','#dec8a2'],g=>{g.fillStyle='#c4a87c';for(let i=0;i<4;i++)g.fillRect(i*17,(i*23)%60,5,2);}),b=paintT(32,32,'#6f8f86',['#66857c','#789990'],g=>{g.fillStyle='#53706a';g.fillRect(0,0,2,32);g.fillStyle='#88a89e';g.fillRect(2,0,1,32);});a.repeat.set(14,4);b.repeat.set(28,2);const p=(t,y0,y1)=>{const m=new T.Mesh(new T.PlaneGeometry(w*3.2,y1-y0),tm(t,{vc:false}));m.position.set(w/2,(y0+y1)/2,-1.6);S.add(m);};p(a,y,h+3);p(b,-3,y);S.add(tb(-14,y-.12,-1.6,w+28,.28,.12,'wood',{ao:0}));};
function monitorF(){const S=new T.Scene(),W=16.72,H=9.41,l=2.2,r=14.85,t=H-1.12,b=H-8.04;parede(S,W,H,5.4);
 // cortiça com os papéis do mural atrás do computador
 S.add(cb(-3.2,6.6,-1.6,17.5,5,.1,'#cf8d55'),tb(-3.4,6.35,-1.6,17.9,.32,.22,'dark'),cb(-.6,6.95,-1.48,2.7,3,.03,'#2f68a8'));for(let i=0;i<5;i++)S.add(box(-.4+i*.56,7.1,-1.44,.03,2.6,.01,'#bcd8f0',{ao:0}),box(-.45,7.1+i*.56,-1.44,2.4,.03,.01,'#bcd8f0',{ao:0}));
 [['#fdedcf',3],['#fdedcf',6.2],['#cfb2e2',9],['#ffd477',11.6]].forEach(([c,x],i)=>S.add(cb(x,7.7+(i%2)*.15,-1.48,1.7,2.4,.03,c),box(x+.25,8.5,-1.44,1.1,.08,.01,'#8b6d52',{ao:0}),box(x+.25,8.2,-1.44,.8,.08,.01,'#8b6d52',{ao:0})));
 S.add(tb(-9,-1.2,-1.55,35,1.75,4,'wood',{k:.6}));
 // corpo do monitor: moldura de plástico chanfrada em volta da tela
 const c='#2b3145',m=(x0,y0,x1,y1)=>S.add(cb(x0,y0,-.5,x1-x0,y1-y0,.62,c));m(l-.42,t,r+.42,t+.36);m(l-.42,b-.52,r+.42,b);m(l-.42,b,l,t);m(r,b,r+.42,t);S.add(cb(l-.3,b-.4,-1,r-l+.6,t-b+.65,.5,'#1f2538'),box(l-.42,t+.33,.1,r-l+.84,.04,.05,'#59627f',{ao:0}),box(l-.42,b-.05,.1,r-l+.84,.04,.05,'#171c2c',{ao:0}));
 S.add(ball(r-.1,b-.27,.16,.07,'#5fe08c',{ao:0}),cb(W/2-1.4,.35,-.6,2.8,.75,.35,c),cb(W/2-3.2,.18,-.9,6.4,.22,1.5,'#353d56',{b:.04}));
 // caneca de lápis, caderno e xícara
 S.add(cl(16.15,.5,.15,.62,.55,1.5,8,'#dd5d2d'));[['#f4ab2d',-.25,.12],['#3983a3',.05,-.1],['#88a51b',.3,-.2]].forEach(([k,x,a])=>S.add(mesh(new T.CylinderGeometry(.09,.09,1.7,6),k,16.15+x,2.3,.15,{r:[0,0,a]}),mesh(new T.ConeGeometry(.09,.24,6),'#f3e3bd',16.15+x-Math.sin(a)*.95,3.24,.15,{r:[0,0,a]})));
 {const g=group(.75,.55,.5,cb(-1.1,0,-.6,2.2,.12,1.3,'#1676b9'),cb(-1.05,.12,-.55,2.1,.2,1.2,'#fff5df'),cb(-1.1,.32,-.6,2.2,.1,1.3,'#1676b9'),box(-.5,.42,-.2,1,.02,.4,'#ffd477',{ao:0}));g.rotation.y=.25;S.add(g);}
 S.add(cl(-3.6,.55,-.4,.75,.6,1.3,8,'#c9593a'),...Array.from({length:7},(_,i)=>{const m=mesh(new T.ConeGeometry(.34,2.6,4),i%2?'#4f9a48':'#3c8240',-3.6+Math.sin(i*.9)*.5,2.9,-.4+Math.cos(i*.9)*.3);m.rotation.set(Math.cos(i*.9)*.35,0,-Math.sin(i*.9)*.5);return m;}));
 return foto(S,1672,941,1,500);}
function quadroF(){const S=new T.Scene(),W=16.71,H=9.41,s=1671/760/100,x0=81*s,x1=679*s,y1=H-40*s,y0=H-340*s,mt='#b4bbbb';parede(S,W,H,6.4);S.add(tb(-4,-2,-1.6,25,2.95,5,'dark',{k:.6}),tb(-4,.9,-1.55,25,.45,.1,'wood'));
 const q=paintT(128,64,'#f8f1df',['#f2ead6','#fdf8ea']),p=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),basic(q));p.position.set((x0+x1)/2,(y0+y1)/2,0);S.add(p);const m=(a,b,c,d)=>S.add(cb(a,b,-.2,c-a,d-b,.36,mt));m(x0-.24,y1,x1+.24,y1+.22);m(x0-.24,y0-.24,x1+.24,y0);m(x0-.24,y0,x0,y1);m(x1,y0,x1+.24,y1);
 for(const x of[x0-.12,x1+.12]){for(const y of[y0-.12,y1+.1])S.add(cb(x-.22,y-.2,-.22,.44,.42,.44,'#3a4668'));S.add(cb(x-.1,.35,-.15,.2,y0-.5,.2,mt),cb(x-.6,.25,-.5,1.2,.16,.9,'#3a4668'));for(const k of[-.45,.45])S.add(bl(x+k,.17,.3,.16,'#252d49'));}
 S.add(cb(x0+3,y0-.34,.1,x1-x0-6,.1,.5,'#929c9d'),cb(8.1,y0-.24,.2,1.1,.26,.3,'#5b4a6c'));[['#1676b9',9.6],['#d6534f',10.7],['#267347',11.8]].forEach(([c,x])=>S.add(mesh(new T.CylinderGeometry(.09,.09,.7,7).rotateZ(Math.PI/2),'#fff5df',x+.3,y0-.14,.35),mesh(new T.CylinderGeometry(.1,.1,.28,7).rotateZ(Math.PI/2),c,x+.7,y0-.14,.35)));
 return foto(S,1671,941);}
// tampo da mesa visto de cima, para o caderno de projetos
function mesaF(){const S=new T.Scene();for(let i=0;i<7;i++)S.add(tb(-1,i*1.45-.4,-.4,19,1.4,.4+(i%3)*.02,'wood',{k:.55,ao:.06}));
 S.add(cl(1.3,6.1,-.1,.62,.62,.5,10,'#dd5d2d',{r:[Math.PI/2,0,0]}),mesh(new T.CylinderGeometry(.5,.5,.52,10).rotateX(Math.PI/2),'#4b2c22',1.3,6.35,-.08,{ao:0}),mesh(new T.TorusGeometry(.3,.09,5,8),'#dd5d2d',2.05,6.35,0));return foto(S,1536,754);}
// parede do quarto com a cortiça vazia, na mesma medida do fundo antigo (843 x 471)
function corticaF(){const S=new T.Scene(),W=8.43,H=4.71;parede(S,W,H,.75);const ck=paintT(64,64,'#cf8d55',['#c4804a','#d99a64','#b97442','#d59560'],g=>{for(let i=0;i<220;i++){g.fillStyle=i%2?'#c98650':'#dba06a';g.fillRect((i*37)%63,(i*53)%64,1,1);}});ck.repeat.set(7,3.3);const p=new T.Mesh(new T.PlaneGeometry(9,3.3),basic(ck));p.position.set(1.4+4.5,H-2.105,-.05);S.add(p);const m=(a,b,c,d)=>S.add(tb(a,b,-.16,c-a,d-b,.26,'dark',{c:'#ffb8a0',ao:.1}));m(1.17,H-.49,11,H-.22);m(1.17,H-3.98,11,H-3.72);m(1.17,H-3.98,1.4,H-.22);
 S.add(cb(-.6,1.5,-1.5,1.4,4,.06,'#8fd0ea'),cb(-.6,1.5,-1.45,.9,1.7,.05,'#7f93b8'),cb(-.6,1.32,-1.45,1.6,.16,.5,'#f3e3bd'));for(let i=0;i<3;i++)S.add(tb(.58+i*.13,1.2,-1.1-(i%2)*.09,.13,4.4,.12,'curt',{ao:.2}));return foto(S,843,471,2);}
const lapis=()=>snap(group(0,0,0,cl(0,-1.12,0,.085,.085,2.2,6,'#f4ab2d'),cl(0,1.08,0,.03,.085,.3,6,'#e8c39a'),cl(0,1.38,0,.004,.03,.1,6,'#252d49'),cl(0,-1.26,0,.09,.09,.16,6,'#a7b1b4'),cl(0,-1.46,0,.085,.085,.22,6,'#ff9fb2')),48,640,cam3(20,.6,0,8.7,48/640,0));
const pilot=()=>snap(group(0,0,0,cl(0,-1.05,0,.15,.15,1.6,8,'#d6534f'),cl(0,-.75,0,.155,.155,.55,8,'#fff5df'),cl(0,.55,0,.165,.165,.7,8,'#a83a3a'),cl(0,1.24,0,.1,.13,.08,8,'#7e2a2a'),cl(0,-1.1,0,.13,.13,.08,8,'#a83a3a')),72,560,cam3(20,.6,0,8,72/560,.08));
const borracha=()=>{const g=group(0,0,0,cb(-.62,-.2,-.3,.55,.4,.6,'#ff9fb2'),cb(-.1,-.22,-.32,.75,.44,.64,'#3b8fd0'));g.rotation.set(1.05,0,0);return snap(g,176,96,cam3(20,0,.3,3.6,176/96,0));};
// ponteiro e dedinho do mouse, com a ponta no lugar certo
function cursores(){const T0=48,c=cam3(24,.7,1,5.2,1,0),ext=(p,d,cor,z,k=1)=>{const s=new T.Shape(p.map(q=>new T.Vector2(q[0]*k,q[1]*k)));return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),cor,0,0,z,{ao:0});},poeC=(n,g,p)=>{g.updateMatrixWorld(true);const u=snap(g,T0,T0,c),v=new T.Vector3(...p).applyMatrix4(g.matrixWorld).project(c);document.documentElement.style.setProperty(n,'url('+u+') '+Math.max(0,Math.round((v.x+1)/2*T0))+' '+Math.max(0,Math.round((1-v.y)/2*T0))+', auto');};
 const P=[[-.62,.92],[-.62,-.62],[-.24,-.28],[.02,-.92],[.32,-.8],[.06,-.18],[.56,-.18]],G=[[-.74,1.16],[-.74,-.88],[-.3,-.52],[-.08,-1.1],[.5,-.86],[.24,-.3],[.84,-.3]];
 const a=group(0,0,0,ext(G,.26,'#252d49',-.2),ext(P,.05,'#fff5df',.065));a.scale.setScalar(.94);a.rotation.set(-.1,-.26,0);poeC('--c-seta',a,[-.74,1.16,.06]);
 const b=(x,y,z,w,h,d,k)=>[cb(x-.07,y-.07,z-.1,w+.14,h+.14,d,'#252d49'),cb(x,y,z,w,h,d-.06,k)],m=group(0,0,0,...b(-.42,-.52,-.16,.94,.74,.36,'#fff5df'),...b(-.42,.1,-.12,.28,.98,.3,'#fff5df'),...b(-.1,.1,-.1,.2,.3,.32,'#f3e3bd'),...b(.13,.08,-.1,.19,.26,.32,'#f3e3bd'),...b(.35,.04,-.1,.17,.22,.32,'#f3e3bd'),...b(-.72,-.34,-.1,.3,.46,.28,'#f3e3bd'),...b(-.34,-.92,-.18,.8,.32,.42,'#dd5d2d'));m.scale.setScalar(.94);m.rotation.set(-.1,-.26,.12);poeC('--c-dedo',m,[-.28,1.15,.1]);}
const FILA=[['monitor',monitorF],['quadro',quadroF],['mesa',mesaF],['cortica',corticaF],['lapis',lapis],['pilot',pilot],['borracha',borracha]];
function fotos(){while(FILA.length){const[n,f]=FILA.shift();poe(n,f());}}
// prepara as cenas aos poucos, logo depois de abrir o jogo
try{cursores();}catch(e){console.error(e);}
(function passo(){setTimeout(()=>{if(!FILA.length)return;const[n,f]=FILA.shift();try{poe(n,f());}catch(e){console.error(e);}passo();},350);})();
const copia=()=>{const k=document.createElement('canvas');k.width=snapR.domElement.width;k.height=snapR.domElement.height;k.getContext('2d').drawImage(snapR.domElement,0,0);return k;};
const RC={},RCV={};
function rosto(k,emo='neutro'){const id=JSON.stringify(k)+emo;if(RC[id])return RC[id];const g=new T.Group(),h=cabeca(k,emo);h.scale.setScalar(1.85);h.rotation.y=Math.PI-.22;g.add(h,cb(-.62,-1.25,-.35,1.24,.85,.7,k.shirt,{b:.12}));const u=snap(g,96,96,cam3(24,0,.1,3.75,1,.01));RC[id]=u;RCV[u]=copia();return u;}
// 2.30 · corpo inteiro, para o provador e o espelho
function corpo(k){const id='corpo'+JSON.stringify(k);if(!RC[id]){const b=boneco(k,false);b.pose({giro:Math.PI-.3,t:0});const g=group(0,0,0,b.g);const u=snap(g,96,96,cam3(24,0,1.1,5.4,1,1.0));RC[id]=u;RCV[u]=copia();}return RC[id];}
function retrato(cv,k,emo){const x=cv.getContext('2d'),W=cv.width,H=cv.height,b=k.shirt||'#8a6aa5';x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.fillStyle=tom(b,.72);x.fillRect(0,0,W,H);x.fillStyle=tom(b,.64);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*W/8,j*H/8,W/8,H/8);const q=RCV[k.corpo?corpo(k):rosto({shirt:b,hair:k.hair||'#4b3020',skin:k.skin||'#e8b991',style:k.style||'short',cap:k.cap,oculos:k.oculos,lente:k.lente},emo||'neutro')];x.drawImage(q,0,emo==='feliz'&&!k.corpo?-H*.03:0,W,H);}
// mesma sorte do rosto antigo: cada nome continua com a mesma pele
function rostoDe(seed,shirt,hair,older){let h=0;for(const c of String(seed||'x'))h=(h*31+c.charCodeAt(0))>>>0;const p=(n,k)=>Math.floor(h/k)%n;return rosto({skin:['#f6d9bd','#e8b991','#bc8662','#9c6548','#754630'][p(5,1)],hair:older?'#c4cac9':(hair||'#4b3020'),shirt:shirt||'#7c5e93',style:['short','long','bun','curly','short','cap'][p(6,7)],cap:shirt||'#7c5e93',oculos:p(5,43)===0});}
// corpo inteiro cortado no peito, para as conversas do quarto
const BU={};function bustoDe(seed,emo='neutro'){const id=seed+emo;if(BU[id])return BU[id];let h=0;for(const c of String(seed||'x'))h=(h*31+c.charCodeAt(0))>>>0;const p=(a,k)=>a[Math.floor(h/k)%a.length],seu=/^Seu /.test(seed),dona=/^Dona /.test(seed),ela=dona||(!seu&&/a$/.test(seed)),b=boneco({skin:p(['#f6d9bd','#e8b991','#bc8662','#9c6548','#754630'],1),hair:seu||dona?'#c4cac9':p(['#2b2024','#4b3020','#7a4527','#2b2024'],11),shirt:p(['#6f5390','#267347','#c9593a','#3b6fb0','#b3863a','#a5446a'],3),style:p(seu?['short','bald','cap']:dona?['bun','long','curly']:ela?['long','bun','curly']:['short','spike','curly','cap'],7),mulher:ela,bigode:seu&&p([0,1],5),cap:p(['#7c5e93','#dd5d2d','#3a4668'],17),oculos:p([0,0,1,0,0],43)},false);b.pose({giro:Math.PI-.25,t:0,emo});b.pose({giro:Math.PI-.25,t:1.2,emo});return BU[id]=snap(group(0,-1.62,0,b.g),440,440,cam3(24,0,.15,3.1,1,0));}
const PR={};function icone(id,c='#8a6aa5'){const k=id+c;return PR[k]||(PR[k]=(()=>{const g=produto(id,c);g.rotation.set(id==='headphones'?.05:id==='speaker'?.12:.75,id==='mouse'?.5:-.42,0);const w=group(0,id==='mouse'?.05:0,0,g);const u=snap(w,112,112,cam3(25,0,.35,id==='keyboard'?5.2:id==='speaker'?4.6:4.1,1,.04));RCV[u]=copia();return u;})());}
const iconeCv=(id,c)=>RCV[icone(id,c)];
let CH=null;
function chefe(c,t,fala){const W=c.canvas.width,H=c.canvas.height;if(!CH){const S=new T.Scene();S.add(new T.HemisphereLight('#ffffff','#a88a90',1.9));const d=new T.DirectionalLight('#ffe9cc',1.8);d.position.set(-3,5,6);S.add(d);CH={S,b:boneco(CHEFE)};S.add(CH.b.g);}
 foto0(W,H);CH.b.pose({giro:Math.PI+.5,t,fala});U.ps.value=1;const k=Math.max(1,Math.round(420/H)),w=W*k,h=H*k;U.res.value.set(w/2,h/2);F.setSize(w,h,false);F.setClearColor(0,0);const cam=new T.PerspectiveCamera(20,W/H,.1,40);cam.position.set(0,1.7,7);cam.lookAt(0,1.06,0);F.render(CH.S,cam);c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);c.drawImage(F.domElement,0,0,W,H);}
function foto0(){if(!F){F=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false,alpha:true});F.setPixelRatio(1);}}
Object.assign(globalThis.LowPoly,{fotos,rosto,rostoDe,bustoDe,icone,iconeCv,retrato,chefe});
