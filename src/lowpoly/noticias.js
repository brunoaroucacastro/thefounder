// 2.57 · fotos das notícias que chegam no celular
import {T,mesh,box,ball,group,U} from './cena.js';
import {tb} from './quarto.js';
import {cb,cl,bl,boneco,produto} from './salas.js';
let R=null;
function tira(S,w,h,p,o,f=30,ceu){if(!R)R=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false,alpha:true});const c=new T.PerspectiveCamera(f,w/h,.1,90);c.position.set(...p);c.lookAt(...o);S.add(new T.HemisphereLight('#fff6ea','#b08a70',1.7));const d=new T.DirectionalLight('#ffe9cc',1.9);d.position.set(-5,8,6);S.add(d);if(ceu)S.background=new T.Color(ceu);U.ps.value=1;U.res.value.set(w/2,h/2);R.setSize(w,h,false);R.render(S,c);const u=R.domElement.toDataURL('image/webp',.92);S.traverse(o=>o.geometry?.dispose());return u;}
const CORES=['#d6534f','#3983a3','#f4ab2d','#88a51b','#dd5d2d','#46516f'];
const cont=(x,y,z,c)=>group(x,y,z,cb(0,0,0,2.3,.95,.95,c),...[...Array(8)].map((_,i)=>cb(.12+i*.28,.06,.94,.1,.82,.05,c,{ao:.5})));
function porto(){const S=new T.Scene();S.add(cb(-20,-.6,-20,50,.3,18.5,'#3983a3'),cb(-20,-.35,-1.5,50,.35,14,'#ac9965'),cb(-20,0,-1.7,50,.12,.3,'#f4ab2d'));
 S.add(cb(-4.6,-.4,-5,9.5,1.4,2.2,'#913735'),cb(-4.6,.95,-5,9.5,.14,2.2,'#fff5df'),cb(3.3,1,-4.7,1.3,1.7,1.6,'#fff5df'),cb(3.2,2.1,-3.2,1.5,.28,.12,'#252d49'),cb(3.7,2.7,-4.2,.5,.8,.5,'#dd5d2d'));
 [[-4.3,0],[-1.8,1],[.7,2],[-3.2,3],[-.6,4]].forEach(([x,i],k)=>S.add(cont(x,1.05+(k>2?.98:0),-4.4,CORES[i])));
 [[-6.2,0,.2,5],[-6.2,.98,.2,2],[-3.6,0,.2,3],[4,0,.4,1],[4.2,.98,.4,0]].forEach(([x,y,z,i])=>S.add(cont(x,y,z,CORES[i])));
 for(const x of[-1.1,.9])S.add(cb(x,0,-1.1,.24,6,.24,'#f4ab2d'));S.add(cb(-1.1,5.8,-6,2.24,.3,6.4,'#f4ab2d'),cb(-.05,3.7,-3.9,.06,2.2,.06,'#252d49'),cb(-.3,3.5,-4.05,.6,.25,.35,'#252d49'));
 [[-1.2,'#d6534f','#e8b991',.25],[0,'#3983a3','#bc8662',-.1],[1.25,'#88a51b','#f6d9bd',-.3]].forEach(([x,c,s,g],i)=>{const b=boneco({shirt:c,skin:s,hair:['#2b2024','#4b3020','#7a4527'][i]});b.pose({giro:Math.PI+g,t:i,fala:i===1});b.g.position.set(x,0,3.1);S.add(b.g);
  S.add(cb(x+.42,.5,3.5,.07,1.9,.07,'#7e5536'),cb(x-.05,1.95,3.52,1,.62,.07,'#fff5df'),cb(x+.08,2.32,3.6,.74,.08,.02,'#d6534f'),cb(x+.08,2.14,3.6,.5,.08,.02,'#d6534f'));});
 return tira(S,640,400,[1.2,3.1,11.2],[.1,1.75,0],32,'#9ad7ff');}
function fabrica(vazio){const S=new T.Scene();S.add(cb(-10,-.3,-6,20,.3,16,'#ac9965'),cb(-10,0,-4.6,20,8,.3,'#83c4d6'),cb(-10,0,-4.4,20,1.4,.15,'#3983a3'));
 for(const x of[-5.4,-1.4,2.6]){S.add(cb(x-.1,0,-3.6,.16,5,.16,'#dd5d2d'),cb(x+3.1,0,-3.6,.16,5,.16,'#dd5d2d'));for(let k=0;k<3;k++){S.add(cb(x-.1,1.5*k+.15,-3.7,3.36,.12,1.3,'#f4ab2d'));for(let i=0;i<(vazio?(k===1&&x<0?1:0):3);i++)S.add(cb(x+.12+i*1,1.5*k+.28,-3.4,.84,.75+((i+k)%2)*.3,.8,['#b58a61','#c99b4b','#b58a61'][(i+k)%3]),cb(x+.46+i,1.5*k+.29,-2.6,.16,.74+((i+k)%2)*.3,.02,'#f3e3bd'));}}
 const M=[[-2.4,0],[-1.2,0],[0,0],[1.2,0],[2.4,0],[-1.8,1],[-.6,1],[.6,1],[1.8,1],[-1.2,2],[0,2],[1.2,2],[-.6,3],[.6,3]];(vazio?[[1.6,0]]:M).forEach(([x,y],i)=>S.add(cb(x-.55,y*.86,.4+(i%3)*.05,1.1,.84,1,i%2?'#c99b4b':'#b58a61'),cb(x-.1,y*.86+.01,1.42+(i%3)*.05,.2,.83,.02,'#f3e3bd')));
 const b=boneco({shirt:'#f4ab2d',skin:'#bc8662',hair:'#2b2024'},true);b.pose({giro:Math.PI-.5,t:1});b.g.position.set(-2.1,0,3.2);S.add(b.g);return tira(S,640,400,[1,2.7,10.2],[-.2,1.75,0],30,'#83c4d6');}
function podio(k){const S=new T.Scene();S.add(cb(-10,-.3,-6,20,.3,16,'#60456f'),cb(-10,0,-3,20,9,.3,'#9876b7'));for(let i=0;i<9;i++)S.add(cb(-6+i*1.5,0,-2.7,.7,9,.05,'#8969a9'));
 S.add(cb(-1,0,-.8,2,1.5,1.7,'#f4ab2d'),cb(-3.1,0,-.7,2.05,.95,1.5,'#d5d9d8'),cb(1.05,0,-.7,2.05,.65,1.5,'#b58a61'));const p=produto(k,'#8a6aa5');p.scale.setScalar(1.5);p.position.set(0,2.55,0);p.rotation.y=-.35;S.add(p);
 const q=produto(k,'#929c9d');q.scale.setScalar(.95);q.position.set(-2.1,1.6,0);q.rotation.y=.4;S.add(q);const r=produto(k,'#c87516');r.scale.setScalar(.9);r.position.set(2.1,1.25,0);r.rotation.y=-.5;S.add(r);
 for(let i=0;i<46;i++){const a=i*2.399,m=cb(Math.sin(a)*(1.4+(i%7)*.55),1.2+(i*37%41)/9,-1.6+(i%5)*.6,.13,.13,.03,['#ffd477','#9ad7ff','#f49a70','#c3d65a'][i%4],{ao:0});m.rotation.set(i,i*2,i*3);S.add(m);}return tira(S,640,400,[0,2.6,9.6],[0,1.95,0],30,'#9876b7');}
function espiao(){const S=new T.Scene();S.add(cb(-10,-.3,-6,20,.3,16,'#46516f'),cb(-10,0,-2.6,20,9,.3,'#3983a3'),cb(-10,0,-2.35,20,1.2,.1,'#20566f'));
 S.add(cb(.2,1.3,-2.3,4,2.4,.12,'#d5d9d8'),cb(.35,1.45,-2.2,3.7,2.1,.05,'#fff5df'));[['#f4ab2d',.6,2.6],['#d6534f',1.5,2.5],['#88a51b',2.5,2.65],['#9876b7',.7,1.65],['#41adfb',1.7,1.7],['#f4ab2d',2.8,1.6]].forEach(([c,x,y])=>S.add(cb(x,y,-2.12,.62,.6,.04,c)));
 const b=boneco({shirt:'#252d49',pants:'#151b30',skin:'#e8b991',hair:'#2b2024',oculos:true,cap:'#46516f'});b.pose({giro:Math.PI+.75,t:0});b.g.scale.setScalar(1.35);b.g.position.set(-1.5,0,.6);S.add(b.g);S.add(cb(-.95,1.35,1.15,.62,.42,.3,'#252d49'),cl(-.5,1.45,1.3,.15,.15,.2,8,'#929c9d',{r:[0,0,Math.PI/2]}),bl(-.72,1.86,1.3,.12,'#fff5df'));
 S.add(cb(-6,0,.4,2.1,5,1,'#7e5536'),cb(-5.9,.3,1.38,1.9,4.4,.05,'#b58a61'));return tira(S,640,400,[.6,2.3,9.4],[-.1,1.75,0],30,'#20566f');}
function aperto(){const S=new T.Scene();S.add(cb(-10,-.3,-6,20,.3,16,'#7e5536'),cb(-10,0,-2.6,20,9,.3,'#dd5d2d'));for(let i=0;i<7;i++)S.add(cb(-5+i*1.7,3.7+(i%2)*.12,-2.2,1.1,.6,.04,['#ffd477','#fff5df','#9ad7ff'][i%3]));
 [[-.62,'#dd5d2d','#e8b991','#4b3020',-.75],[.62,'#252d49','#bc8662','#929c9d',.75]].forEach(([x,shirt,skin,hair,g],i)=>{const b=boneco({shirt,skin,hair,oculos:i===1});b.pose({giro:Math.PI+g,t:i,fala:!i});b.g.scale.setScalar(1.35);b.g.position.set(x*1.5,0,.6);S.add(b.g);});
 S.add(cl(0,0,.9,.5,.6,1.05,8,'#4b3020'),cl(0,1.05,.9,.2,.28,.12,8,'#c99b4b'),cl(0,1.17,.9,.05,.05,.25,6,'#f4ab2d'),cl(0,1.4,.9,.3,.14,.46,8,'#f4ab2d'));return tira(S,640,400,[0,2.4,8.6],[0,1.7,0],30,'#dd5d2d');}
function saida(){const S=new T.Scene();S.add(cb(-10,-.3,-6,20,.3,16,'#d5d9d8'),cb(-10,0,-2.6,20,9,.3,'#83c4d6'),cb(1.2,0,-2.35,2.2,4,.12,'#4b3020'),cb(1.36,0,-2.28,1.88,3.8,.08,'#ffd477'),cb(-3.8,0,-1.8,2.6,1.1,1.1,'#fff5df'),cb(-3.1,1.1,-1.5,1.1,.75,.12,'#252d49'));
 const b=boneco({shirt:'#9876b7',skin:'#e8b991',hair:'#7a4527'});b.pose({giro:Math.PI-.7,t:0,carrega:true});b.g.scale.setScalar(1.35);b.g.position.set(-.3,0,.6);S.add(b.g);S.add(cb(-.02,1.15,1.05,.95,.6,.7,'#b58a61'),cb(.2,1.75,1.2,.12,.4,.1,'#88a51b'),cb(.45,1.75,1.3,.3,.28,.05,'#9ad7ff'));return tira(S,640,400,[.4,2.3,9],[.1,1.7,0],30,'#83c4d6');}
const FEITA={},CENAS={porto,fabrica:()=>fabrica(false),vazio:()=>fabrica(true),podio,espiao,aperto,saida};
globalThis.LowPoly.noticia=(f,k)=>{const id=f+(k||'');if(!FEITA[id])try{FEITA[id]=(CENAS[f]||porto)(k||'headphones');}catch(e){console.error(e);return'';}return FEITA[id];};
