// Personagem aprovado (estilo Equilibrado), com juntas, rosto que muda, jeitos de andar e pular e emoções.
import {T,mesh,box,group,tex as tex0,headphones,rng} from './cena.js';
import {tm,tom,blob,paintT} from './quarto.js';
const tex=(...a)=>{const t=tex0(...a);t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t;};const sp=(v,e)=>Math.sign(v)*Math.abs(v)**e,lerp=(a,b,t)=>a+(b-a)*t;
const ang=(i,n)=>-Math.PI+2*Math.PI*(i+.5)/n;
// anel: [y, meia largura, frente, costas]
const pt=(r,a,e)=>[r[1]*sp(Math.sin(a),e),r[0],-(Math.cos(a)>0?r[2]:r[3]??r[2])*sp(Math.cos(a),e)];
const perim=(r,n,e)=>{const L=[0];for(let i=0;i<n;i++){const p=pt(r,ang(i,n),e),q=pt(r,ang(i+1,n),e);L.push(L[i]+Math.hypot(p[0]-q[0],p[2]-q[2]));}return L;};
function malha(P,U,I,map,o){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const N=g.attributes.normal;
 if(o.cos)for(const[a,b]of o.cos){const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;for(const k of[a,b])N.setXYZ(k,x/l,y/l,z/l);}
 const m=new T.Mesh(g,tm(map,{vc:false,flat:!!o.flat,side:o.dois?T.DoubleSide:T.FrontSide}));m.castShadow=true;return m;}
function loft(R,n,map,o={}){const e=o.e||1,P=[],U=[],I=[],m=n+1,big=R.reduce((a,b)=>b[1]>a[1]?b:a),L=perim(big,n,e),y0=R[0][0],y1=R[R.length-1][0],cos=[];
 R.forEach((r,j)=>{for(let i=0;i<=n;i++){P.push(...pt(r,ang(i,n),e));U.push((L[i]+(L[n]-L[n-1])/2)/L[n],.015+.97*(r[0]-y0)/(y1-y0));}cos.push([j*m,j*m+n]);});
 for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=j*m+i,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d);}
 for(const j of[0,R.length-1]){const k=P.length/3,v=j?.985:.015;P.push(0,R[j][0],0);U.push(.5,v);for(let i=0;i<n;i++)j?I.push(j*m+i,k,j*m+i+1):I.push(i,i+1,k);}
 return malha(P,U,I,map,{...o,cos});}
const anel=(R,y)=>{if(y<=R[0][0])return[y,...R[0].slice(1)];for(let i=1;i<R.length;i++)if(y<=R[i][0]){const t=(y-R[i-1][0])/(R[i][0]-R[i-1][0]);return[y,1,2,3].map((_,k)=>k?lerp(R[i-1][k]??R[i-1][2],R[i][k]??R[i][2],t):y);}return[y,...R[R.length-1].slice(1)];};
// casca por cima do crânio: base(a) diz até onde o cabelo desce em cada lado
function casca(R,n,map,o){const e=o.e||1,F=6,P=[],U=[],I=[],m=n+1,top=R[R.length-1][0],r=rng(o.s||7),J=[...Array(n)].map(()=>r()*2-1),vol=o.vol||0,cos=[];
 for(let j=0;j<=F;j++){for(let i=0;i<=n;i++){const a=ang(i,n),yb=o.base(Math.abs(Math.atan2(Math.sin(a),Math.cos(a))),J[i%n]),y=lerp(yb,o.topo?o.topo(Math.abs(a)):top,j/F),q=anel(R,Math.max(y,o.min??-9)),k=o.off+(vol?vol*(rng(i%n*31+j*7+3)()*2-1):0),t=[y+Math.max(0,y/top)*o.off*1.3,q[1]+k,q[2]+k,(q[3]??q[2])+k];P.push(...pt(t,a,e));U.push(i/n*2,j/F);}cos.push([j*m,j*m+n]);}
 for(let j=0;j<F;j++)for(let i=0;i<n;i++){const a=j*m+i,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d);}
 if(!o.topo){const k=P.length/3;P.push(0,top+o.off*1.6,0);U.push(.5,1);for(let i=0;i<n;i++)I.push(F*m+i,k,F*m+i+1);}
 return malha(P,U,I,map,{flat:o.flat,dois:true,cos});}
const fio=c=>tex(32,32,g=>{const r=rng(5);g.fillStyle=c;g.fillRect(0,0,32,32);for(let x=0;x<32;x+=2){g.fillStyle=tom(c,.72+r()*.62);g.fillRect(x,r()*10|0,1+(r()*2|0),14+r()*18|0);}g.fillStyle=tom(c,.7);g.fillRect(0,28,32,4);});
const pano=(c,f)=>tex(64,64,g=>{const r=rng(9);g.fillStyle=c;g.fillRect(0,0,64,64);for(let i=0;i<130;i++){g.fillStyle=tom(c,r()<.5?.94:1.06);g.fillRect(r()*64|0,r()*64|0,2,1);}f&&f(g);});
/* ---------- rosto pintado ---------- */
const HE=[[-.3,.1,.14,.06],[-.24,.18,.215,.14],[-.12,.235,.25,.21],[.03,.255,.26,.26],[.16,.24,.245,.26],[.25,.175,.18,.2],[.3,.08,.08,.1]];
const E0={R:HE,n:12,e:.9,hs:1,hy:1.64,H:.74,S:1.28,w:[.185,.18,.225,.2],d:.15,arm:[.082,.06,.5],leg:[.112,.085],pesc:.085,rosto:'medio',olhoY:0,nariz:'medio',esc:1};
function cabecaG(k,s){const h=group(0,s.hy,0),R=s.R,n=s.n,e=s.e,flat=s.flat,per=perim(R.reduce((a,b)=>b[1]>a[1]?b:a),n,e)[n],y0=R[0][0],y1=R[R.length-1][0],fr=y=>-anel(R,y)[2],lado=y=>anel(R,y)[1],pele=pano(k.skin),pel=(...a)=>loft(...a);
 h.add(loft(R,n,cara(k,'neutro',false,false,false),{e,flat}));
 for(const x of[-1,1]){const o=loft([[-.055,.02,.03,.03],[0,.03,.045,.045],[.05,.022,.035,.035]],6,pele,{flat});o.position.set(x*(lado(-.03)+.01),s.olhoY-.03,.02);h.add(o);}
 {const q=s.nariz,c=pano(tom(k.skin,.97)),y=s.olhoY;let N=null;if(q==='real')N=loft([[-.095,.012,.01,.01],[-.075,.04,.05,.01],[0,.02,.022,.01],[.045,.014,.006,.01]],6,c);if(q==='medio')N=loft([[-.09,.02,.02,.01],[-.065,.036,.042,.01],[0,.018,.012,.01]],6,c);if(q==='bloco')N=loft([[-.08,.035,.04,.01],[-.02,.035,.04,.01]],8,c,{e:.22,flat:1});if(q==='bola')N=mesh(new T.SphereGeometry(.04,7,5),tom(k.skin,.93),0,-.06,0,{ao:0});if(q==='mini')N=loft([[-.075,.012,.012,.01],[-.055,.02,.022,.01],[-.02,.01,.004,.01]],6,c);N.position.z=fr(y-.05)+.004;h.add(N);}
 const cab=fio(k.hair),st=['short','spike','cap','bun','long','curly','bald'].includes(k.style)?k.style:'short',sh=(b,o={})=>h.add(casca(R,n*(flat?1:1.5)|0,cab,{base:b,off:.032,e,flat,s:4,...o}));
 const j=flat?0:.03,fy=.155;
 if(st==='short')sh((a,q)=>a<.85?fy+q*j+.015*Math.cos(a*3):a<1.5?.0:-.13+q*.02,{off:.04});
 if(st==='spike'){sh((a,q)=>a<.9?.13+q*.045:a<1.5?-.02+q*.03:-.15+q*.03,{off:.045,vol:flat?0:.012});if(!flat)for(let i=0;i<7;i++){const a=-1.3+i*.43,c=mesh(new T.ConeGeometry(.07,.17,4),tom(k.hair,1.2),Math.sin(a)*.12,.31+(i%2)*.02,-Math.cos(a)*.1+.03,{ao:.2,r:[-.5*Math.cos(a)-.2,0,-Math.sin(a)*.9]});h.add(c);}}
 if(st==='cap'){sh((a)=>a<.9?.13:a<1.5?-.01:-.13);const cc=pano(k.cap),d=casca(R,n,cc,{base:a=>.115-.02*Math.cos(a),off:.055,e,flat});h.add(d);const z=fr(.1),w=lado(.1),ab=loft([[-.012,w*.92,.2,.02],[.012,w*.92,.2,.02]],n,pano(tom(k.cap,.78)),{e,flat:1});ab.position.set(0,.115,z+.01);ab.rotation.x=-.16;h.add(ab,mesh(new T.SphereGeometry(.022,5,4),tom(k.cap,.7),0,.375,.0,{ao:0}));}
 if(st==='bun'){sh((a,q)=>a<.9?fy+.035*Math.cos(a*3.4):a<1.6?.0:-.14,{off:.035});h.add(loft([[-.09,.05,.05],[-.04,.105,.1],[.04,.105,.1],[.09,.05,.05]],8,cab,{flat}));h.children[h.children.length-1].position.set(0,.29,.2);}
 if(st==='long'){const B=s.hs>1.3?-.36:-.5;sh((a,q)=>a<.95?.15+.03*Math.cos(a*3+1):B+q*.03,{off:.05,min:-.06});}
 if(st==='curly'){sh((a,q)=>a<.9?.14+q*.03:a<1.5?.0:-.13,{off:.085,vol:flat?0:.03,flat:1});if(flat)sh(()=>.2,{off:.1});else{const q=rng(11);for(let i=0;i<30;i++){const y=[.29,.2,.1,.0][i%4],m=y>.25?4:9,a=(i/30*6.283*4+q())%6.283,A=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(y<.15&&A<1.15)continue;const v=anel(R,y),b=mesh(new T.IcosahedronGeometry(.062+q()*.018,0),tom(k.hair,1.05+q()*.5),Math.sin(a)*(v[1]+.07),y+.05,-Math.cos(a)*((Math.cos(a)>0?v[2]:v[3]??v[2])+.06),{ao:.25});b.rotation.set(q()*3,q()*3,0);h.add(b);}}}
 if(st==='bald')h.add(casca(R,n*1.5|0,cab,{base:a=>a>1.25?-.13:.06,topo:a=>a>1.25?.09:.061,off:.016,e,flat}));
 if(k.oculos){const c=k.arm||'#3a3040',y=s.olhoY+.008,z=fr(y)-.018,x=s.rosto==='real'?.082:s.rosto==='grande'?.112:.096,q=s.rosto==='grande'?.092:s.rosto==='real'?.058:.072;for(const i of[-1,1]){if(flat){h.add(box(i*x-q,y+q,z-.01,q*2,.018,.02,c,{ao:0}),box(i*x-q,y-q,z-.01,q*2,.018,.02,c,{ao:0}),box(i*x-q,y-q,z-.01,.018,q*2,.02,c,{ao:0}),box(i*x+q-.018,y-q,z-.01,.018,q*2,.02,c,{ao:0}));}else h.add(mesh(new T.TorusGeometry(q,.011,4,10),c,i*x,y,z,{ao:0,r:[0,i*-.12,0]}));if(k.lente&&!flat)h.add(mesh(new T.CircleGeometry(q,10),'#1f2238',i*x,y,z-.012,{ao:0,r:[0,Math.PI+i*-.12,0]}));h.add(box(i*(lado(y)+.014)-.006,y,z+.02,.012,.016,-z+.02,c,{ao:0}));}h.add(box(-x+q-.01,y,z-.006,Math.max(.02,2*(x-q)+.02),.014,.012,c,{ao:0}));}
 if(k.fone){const f=headphones('#252d49',k.fone===true?'#f4ab2d':k.fone);f.scale.setScalar((lado(0)+(s.hs>1.3?.03:.075))/.62);f.position.set(0,.02,.02);h.add(f);}
 h.scale.setScalar(s.hs);return h;}
/* ---------- rosto que muda ---------- */
const CARA={neutro:{o:'aberto',b:[-3,2],m:'leve'},feliz:{o:'arco',b:[-2,1],m:'sorrisao',q:1},rindo:{o:'aperta',b:[-1,1],m:'gargalha',lag:1,q:1},encantado:{o:'coracao',b:[-3,1],m:'sorrisao',q:1},espanto:{o:'arregala',b:[-4,1],m:'o'},medo:{o:'arregala',b:[-3,4],m:'treme',frio:1},raiva:{o:'bravo',b:[4,-5],m:'dentes',quente:1},triste:{o:'caido',b:[-1,4],m:'triste',lag:1},pensando:{o:'lado',b:[0,0],um:-3,m:'lado'},dorme:{o:'fecha',b:[0,1],m:'leve'},cansado:{o:'semi',b:[1,1],m:'reta',olheira:1}};
const LEVE={feliz:{o:'aberto',b:[-3,1],m:'sorriso',q:1},rindo:{o:'arco',b:[-1,0],m:'sorrisao',q:1},encantado:{o:'aberto',b:[-2,1],m:'sorriso',q:1},espanto:{o:'aberto',b:[-3,0],m:'oo'},medo:{o:'aberto',b:[-2,3],m:'treme'},raiva:{o:'bravo',b:[2,-3],m:'triste'},triste:{o:'caido',b:[0,2],m:'triste'}};
const CORA=['.##.##.','#######','#######','.#####.','..###..','...#...'];
function cara(k,emo,forte,pisca,fala){const s=E0,R0=s.R,per=perim(R0.reduce((a,b)=>b[1]>a[1]?b:a),s.n,s.e)[s.n],y0=R0[0][0],y1=R0[R0.length-1][0],c=(!forte&&LEVE[emo])||CARA[emo]||CARA.neutro;
 return tex(128,64,g=>{const r=rng(3),Y=y=>Math.round((y1-y)/(y1-y0)*64),p=k.skin,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),w,h);},E=(d,y,w,h,q)=>{R(72+d,y,w,h,q);R(56-d-w,y,w,h,q);},es='#2d2333',som=tom(p,.86),cb=tom(k.velho?'#b9b7b0':k.hair,k.velho?1:.75),br='#fbf6ea',ir=k.olho||'#4b3020',pu='#1d1622',yt=Y(.05),my=Y(-.15),bo='#5e2328';
  R(0,0,128,64,p);for(let i=0;i<150;i++)R(r()*128|0,r()*64|0,2,1,tom(p,r()<.5?.965:1.03));R(0,54,128,10,som);R(0,51,128,3,tom(p,.94));
  if(c.quente){for(let y=8;y<50;y++)R(40,y,48,1,'rgba(214,48,40,'+(.34-(y-8)*.006).toFixed(3)+')');}if(c.frio)for(let y=8;y<44;y++)R(38,y,52,1,'rgba(80,120,205,'+(.36-(y-8)*.01).toFixed(3)+')');
  g.globalAlpha=c.q?.5:.26;E(4,yt+12,8,4,'#d9503f');g.globalAlpha=1;if(k.velho){R(56,Y(.19),16,1,tom(p,.88));E(5,yt+12,2,6,tom(p,.88));}
  const iris=(dx,dy)=>{E(-3,yt,5,9,ir);E(-2,yt+2,3,5,pu);R(72,yt+1,2,2,'#fff');R(54,yt+1,2,2,'#fff');},olho=()=>{E(-3,yt,7,9,br);iris();},cilio=y=>{E(-4,y,9,2,es);if(k.mulher)E(5,y-1,2,2,es);};
  const o=pisca&&!/arco|aperta|coracao/.test(c.o)?'fecha':c.o;
  if(o==='aberto'){olho();E(-4,yt-1,6,2,es);E(2,yt,3,2,es);if(k.mulher)E(5,yt+1,2,2,es);}
  if(o==='fecha')for(let i=0;i<9;i++)E(i-4,yt+5+(i===0||i===8?-1:0),1,2,es);
  if(o==='arco'){for(let i=0;i<9;i++)E(i-4,yt+2+Math.round((i-4)*(i-4)/3.4),1,3,es);}
  if(o==='aperta'){for(let i=0;i<8;i++){E(i-4,yt+4-Math.round(i*.55),1,2,es);E(i-4,yt+5+Math.round(i*.55),1,2,es);}}
  if(o==='coracao'){E(-4,yt,9,9,tom(p,.96));for(const x of[52,69])CORA.forEach((l,j)=>[...l].forEach((q,i)=>{if(q==='#')R(x+i,yt+1+j+(j>2?1:0),1,j===2?2:1,'#e2324a');}));for(const x of[53,70])R(x,yt+2,2,1,'#ffb7bd');}
  if(o==='arregala'){E(-5,yt-4,11,15,es);E(-4,yt-3,9,13,br);E(-2,yt+1,4,5,ir);E(-1,yt+2,2,3,pu);R(71,yt+1,1,1,'#fff');R(55,yt+1,1,1,'#fff');}
  if(o==='bravo'){olho();for(let i=0;i<9;i++){const h=Math.round(5-i*.55);E(i-4,yt-2,1,h+2,tom(p,.84));E(i-4,yt+h,1,2,es);}}
  if(o==='caido'){olho();E(-3,yt+7,7,2,'#a9d6ef');for(let i=0;i<9;i++){const h=Math.round(1+i*.5);E(i-4,yt-2,1,h+2,tom(p,.95));E(i-4,yt+h,1,2,es);}}
  if(o==='semi'){olho();E(-4,yt-2,9,7,tom(p,.9));E(-4,yt+4,9,2,es);}
  if(o==='lado'){E(-3,yt,7,9,br);for(const x of[54,69]){R(x+1,yt,5,7,ir);R(x+2,yt+1,3,4,pu);R(x+4,yt+1,1,1,'#fff');}cilio(yt-1);}
  if(c.olheira)E(-3,yt+10,7,2,tom(p,.74));
  if(c.lag)E(forte?1:2,yt+10,2,7,'#8fd3f2'),E(1,yt+15,3,3,'#8fd3f2');
  const by=Y(.125);for(let i=0;i<9;i++){const y=by+c.b[0]+Math.round(c.b[1]*i/8);if(c.um!=null){R(72+i-4,by+c.um,1,2,cb);R(55-i+4,by+2,1,2,cb);}else E(i-4,y,1,emo==='raiva'?3:2,cb);}
  const M=(x,y,w,h,q)=>R(64+x,my+y,w,h,q),ln=tom(p,.5),lb=k.mulher?'#b4524e':tom(p,.78),ova=(w,h,y,dente)=>{for(let j=0;j<h;j++){const q=Math.round(w*Math.sqrt(1-((j+.5)/h*2-1)**2)/2)*2;M(-q/2,y+j,q,1,bo);}if(dente)M(-w/4,y+1,w/2,2,br);},ri=(w,h)=>{for(let j=0;j<h;j++){const q=Math.round(w*Math.sqrt(1-(j/h)**2)/2)*2;M(-q/2,j-2,q,1,j<2?br:j>h*.6&&q<w*.85?'#c9525a':bo);}M(-w/2-1,-3,w+2,1,ln);M(-w/2-1,-3,1,2,ln);M(w/2,-3,1,2,ln);};
  let m=c.m;if(fala&&/leve|sorriso$|reta|triste|treme|lado/.test(m))m='fala';
  if(m==='leve'){M(-6,0,12,1,ln);M(-7,-1,2,1,ln);M(5,-1,2,1,ln);M(-4,1,8,2,lb);}
  if(m==='reta'){M(-5,1,10,1,ln);M(-4,2,8,1,lb);}
  if(m==='sorriso')for(let x=-8;x<8;x++)M(x,2-Math.round(((x+.5)/8)**2*4),1,2,ln);
  if(m==='sorrisao')ri(18,8);if(m==='gargalha')ri(20,11);
  if(m==='o')ova(10,11,-3);if(m==='oo')ova(6,6,-1);if(m==='fala')ova(12,6,-1,1);
  if(m==='triste')for(let x=-7;x<7;x++)M(x,Math.round(((x+.5)/7)**2*3),1,2,ln);
  if(m==='treme')for(let x=-8;x<8;x++)M(x,[0,1,2,1][(x+8)%4],1,2,ln);
  if(m==='lado'){M(0,0,8,2,ln);M(7,-1,2,2,ln);}
  if(m==='dentes'){M(-10,-2,20,8,bo);M(-9,-1,18,6,br);for(let x=-6;x<9;x+=3)M(x,-1,1,6,'#b9ad9c');M(-9,2,18,1,'#8f8576');}
  if(k.barba)for(let i=0;i<150;i++){const x=(r()*2-1)*34|0,y=Y(-.13)+(r()*22|0);if(Math.abs(x)>11||y>my+10)R(64+x,y,2,1,tom(p,.72));}
  if(k.bigode){R(54,my-5,20,4,cb);R(53,my-3,3,3,cb);R(72,my-3,3,3,cb);}
 });}
/* ---------- marcas em 3D em cima da cabeça ---------- */
const MARCA={feliz:['#ffd866',['..#..','..#..','#####','.###.','.#.#.']],rindo:['#ffd866',['#.#..#.','#.#.#.#','###.###','#.#.#.#','#.#.#.#']],encantado:['#e2324a',['.#.#.','#####','#####','.###.','..#..']],espanto:['#ffd866',['##','##','##','##','..','##']],medo:['#8fd3f2',['..#..','.##..','.###.','####.','.##..']],raiva:['#e2453f',['.#.#.','##.##','.....','##.##','.#.#.']],triste:['#8fd3f2',['..#..','..#..','.###.','.###.','..#..']],pensando:['#fff5df',['.##.','#..#','..#.','....','..#.']],cansado:['#c5ccdf',['####','..#.','.#..','#...','####']]};
function marca(e){const m=MARCA[e];if(!m)return null;const g=new T.Group(),u=.055;m[1].forEach((l,y)=>[...l].forEach((c,x)=>{if(c==='#')g.add(box((x-l.length/2)*u,-(y-2)*u,-.03,u,u,.06,m[0],{ao:.1}));}));return g;}
/* ---------- 2.54 · o corpo vira uma peça só com esqueleto: mesma malha, textura e movimento, com 1 desenho em vez de 26 ---------- */
function cola(g,ossos,fora){g.updateMatrixWorld(true);const L=[],set=new Set(ossos);g.traverse(m=>{if(!m.isMesh||fora.has(m)||m.material.transparent||m.material.alphaTest)return;let p=m;while(p&&!set.has(p))p=p.parent;if(!p)return;const u=m.geometry.attributes.uv,mp=m.material.map;if(mp&&!mp.image?.getContext)return;if(mp)for(let i=0;i<u.count;i++)if(u.getX(i)<-.002||u.getX(i)>1.3||u.getY(i)<-.002||u.getY(i)>1.002)return;L.push([m,p]);});
 // todas as texturas do boneco lado a lado, com 1 pixel de folga
 const W=512,caixa=new Map(),imgs=[...new Set(L.map(([m])=>m.material.map?.image).filter(Boolean))].sort((a,b)=>b.height-a.height);let x=6,y=0,alt=6;for(const i of imgs){const lg=Math.ceil(i.width*1.3);if(x+lg+2>W){x=0;y+=alt;alt=0;}caixa.set(i,[x+1,y+1]);x+=lg+2;alt=Math.max(alt,i.height+2);}const A=y+alt;
 const at=tex(W,A,q=>{q.fillStyle='#fff';q.fillRect(0,0,5,5);for(const[i,[a,b]]of caixa){const w=i.width,h=i.height;const lg=Math.ceil(w*1.3),r=lg-w+1;q.drawImage(i,0,0,1,h,a-1,b,1,h);q.drawImage(i,a,b);q.drawImage(i,0,0,r,h,a+w,b,r,h);for(const[s,d]of[[0,-1],[h-1,h]]){q.drawImage(i,0,s,w,1,a,b+d,w,1);q.drawImage(i,0,s,r,1,a+w,b+d,r,1);}}});
 const P=[],N=[],U=[],C=[],J=[],K=[],mt=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3(),q=[new T.Vector3(),new T.Vector3(),new T.Vector3()],e1=new T.Vector3(),e2=new T.Vector3();
 for(const[m,osso]of L){mt.copy(osso.matrixWorld).invert().multiply(m.matrixWorld);nm.getNormalMatrix(mt);const G=m.geometry.index?m.geometry.toNonIndexed():m.geometry,p=G.attributes.position,no=G.attributes.normal,u=G.attributes.uv,co=m.material.vertexColors?G.attributes.color:null,i0=m.material.map?.image,bx=i0&&caixa.get(i0),id=ossos.indexOf(osso),vira=mt.determinant()<0;
  for(let i=0;i<p.count;i+=3){for(let k=0;k<3;k++)q[k].fromBufferAttribute(p,i+k).applyMatrix4(mt);if(m.material.flatShading)n.crossVectors(e1.subVectors(q[1],q[0]),e2.subVectors(q[2],q[0])).normalize().multiplyScalar(vira?-1:1);
   const lados=m.material.side===T.DoubleSide?[1,-1]:[1];for(const s of lados)for(const k of(s>0)!==vira?[0,1,2]:[0,2,1]){P.push(q[k].x,q[k].y,q[k].z);if(m.material.flatShading)N.push(n.x*s,n.y*s,n.z*s);else{v.fromBufferAttribute(no,i+k).applyMatrix3(nm).normalize();N.push(v.x*s,v.y*s,v.z*s);}
    if(bx)U.push((bx[0]+u.getX(i+k)*i0.width)/W,1-(bx[1]+(1-u.getY(i+k))*i0.height)/A);else U.push(2.5/W,1-2.5/A);co?C.push(co.getX(i+k),co.getY(i+k),co.getZ(i+k)):C.push(1,1,1);J.push(id,0,0,0);K.push(1,0,0,0);}}}
 const G=new T.BufferGeometry(),f=(k,a,z)=>G.setAttribute(k,new T.Float32BufferAttribute(a,z));f('position',P,3);f('normal',N,3);f('uv',U,2);f('color',C,3);G.setAttribute('skinIndex',new T.Uint16BufferAttribute(J,4));f('skinWeight',K,4);
 const s=new T.SkinnedMesh(G,tm(at,{flat:false}));s.castShadow=true;s.boundingSphere=new T.Sphere(new T.Vector3(0,.8,0),1.7);s.bind(new T.Skeleton(ossos,ossos.map(()=>new T.Matrix4())),new T.Matrix4());g.add(s);L.forEach(([m])=>m.removeFromParent());return s;}
/* ---------- corpo com juntas ---------- */
export function pessoa(k,sombra=true){const s=E0,{n,e,H,S,d}=s,q=e*.8,g=new T.Group(),cx=new T.Group(),tr=group(0,H,0),pc=group(0,S+.06-H,0),mk=group(0,s.hy+.3,0);if(sombra)g.add(blob(0,0,1,.9,.02));g.add(cx);cx.add(tr,mk);
 const cam=pano(k.shirt,c=>{c.fillStyle=tom(k.shirt,.86);c.fillRect(0,56,64,8);const p=tom(k.shirt,.74);if(k.gravata){c.fillStyle='#ffffff';c.fillRect(27,0,10,5);c.fillStyle=k.gravata;c.fillRect(30,3,4,40);c.fillRect(29,30,6,12);}else if(k.gola){c.fillStyle=k.gola;c.fillRect(25,0,14,7);c.fillRect(28,7,8,4);c.fillStyle=k.skin;c.fillRect(29,0,6,6);c.fillStyle=p;for(let y=16;y<52;y+=11)c.fillRect(31,y,2,2);}else{c.fillStyle=p;c.fillRect(0,2,64,2);}
  if(k.trim){c.fillStyle=k.trim;c.fillRect(30,4,4,52);}if(k.colete){c.fillStyle=k.colete;c.fillRect(0,5,28,55);c.fillRect(36,5,28,55);c.fillRect(28,24,8,36);c.fillStyle='#f4ab2d';for(let y=30;y<56;y+=9)c.fillRect(31,y,2,2);}
  if(k.listra){c.fillStyle=k.listra;for(let y=9;y<58;y+=12)c.fillRect(0,y,64,6);}if(k.flor){const f=['#ffd477','#ff8fb0','#fff3d6'];for(let i=0;i<22;i++){const x=(i*23)%60,y=(i*37)%52+4;c.fillStyle=f[i%3];c.fillRect(x+1,y,2,4);c.fillRect(x,y+1,4,2);c.fillStyle='#e2503f';c.fillRect(x+1,y+1,1,1);}}if(k.faixa){c.fillStyle=k.faixa;c.fillRect(0,22,64,9);}if(k.bolso){c.fillStyle=p;c.fillRect(37,19,8,9);c.fillStyle=k.shirt;c.fillRect(38,21,6,6);}if(k.apron){c.fillStyle=k.apron;c.fillRect(20,20,24,44);c.fillRect(24,0,3,20);c.fillRect(37,0,3,20);c.fillStyle=tom(k.apron,.85);c.fillRect(26,40,12,10);}else{c.fillStyle='#4b3020';c.fillRect(0,60,64,4);c.fillStyle='#e4bc68';c.fillRect(30,60,4,4);}});
 const h0=S-H;tr.add(loft([[-.05,.212,d*1.08],[h0*.35,.192,d*.95],[h0*.72,.226,d*1.05,d],[h0-.02,.2,d*.85],[h0+.05,.11,d*.6]],n,cam,{e:q}),loft([[h0-.02,.085,.085],[h0+.16,.08,.08]],8,pano(tom(k.skin,.88))));
 const cp=k.pants||'#46516f',cal=pano(cp,c=>{c.fillStyle=tom(cp,.84);c.fillRect(6,0,2,64);});cx.add(group(0,H,0,loft([[-.12,.15,d*.85],[-.05,.2,d],[0,.205,d*1.02]],n,cal,{e:q})));
 const h=cabecaG(k,s);h.position.y=s.hy-S-.06;pc.add(h);tr.add(pc);const face=h.children[0],caras={};
 const pele=pano(k.skin),[ar,aw,L]=s.arm,L1=.25,L2=.24,mang=(f)=>tex(8,32,c=>{c.fillStyle=k.skin;c.fillRect(0,0,8,32);const m=Math.round(32*f);c.fillStyle=tom(k.shirt,.95);c.fillRect(0,0,8,m);c.fillStyle=tom(k.shirt,.74);c.fillRect(0,m-2,8,2);}),m1=k.longa?pano(tom(k.shirt,.95)):mang(.84),m2=k.longa?mang(.9):pele;
 const bra=[-1,1].map(x=>{const o=group(x*(.2+ar*.7),h0-.05,0),c=group(0,-L1,0);o.add(loft([[-L1-.02,.062,.064],[-L1*.5,.074,.078],[-.04,ar,ar*1.05],[.04,ar*.6,ar*.65]],8,m1),c);c.add(loft([[-L2,aw*.92,aw*.92],[-L2*.5,.062,.064],[0,.064,.066],[.035,.045,.045]],8,m2),(()=>{const m=loft([[-.14,aw*.6,aw*.8],[-.085,aw*.95,aw*1.2],[0,aw*.8,aw*.85]],6,pele);m.position.y=-L2+.01;return m;})());tr.add(o);return{o,c,x};});
 const P1=H*.47,P2=H*.53,sap=k.shoes||'#e9e2d0',ts=tex(8,8,c=>{c.fillStyle=sap;c.fillRect(0,0,8,8);c.fillStyle=tom(sap,.62);c.fillRect(0,5,8,3);}),per=[-1,1].map(x=>{const o=group(x*.1,H,0),c=group(0,-P1,0),f=group(0,-P2+.07,0),lb=.085;o.add(loft([[-P1-.02,.088,.09],[-P1*.5,.1,.105],[-.02,.104,.118],[.03,.09,.1]],8,cal),c);c.add(loft([[-P2+.06,lb,lb],[-P2*.5,.09,.094],[0,.09,.092],[.05,.066,.066]],8,cal),f);f.add(loft([[-.07,lb*1.12,lb*2.1,lb*1.2],[-.035,lb*1.15,lb*2.15,lb*1.2],[.03,lb*.95,lb*1.1,lb*1.05]],8,ts,{e:.8}));cx.add(o);return{o,c,f};});
 // peça miúda não precisa de sombra própria
 g.traverse(m=>{if(m.isMesh){m.geometry.computeBoundingSphere();if(m.geometry.boundingSphere.radius<.15)m.castShadow=false;}});
 if(k.sacola){const y=-L2-.36;bra[1].c.add(box(-.05,y,-.15,.1,.28,.3,k.sacola,{ao:.2}),box(-.055,y+.1,-.06,.11,.09,.12,'#fff3d6',{ao:0}));for(const z of[-.09,.07])bra[1].c.add(box(-.01,y+.28,z,.02,.1,.02,'#fff3d6',{ao:0}));}
 cola(g,[cx,tr,pc,...bra.flatMap(b=>[b.o,b.c]),...per.flatMap(l=>[l.o,l.c,l.f])],new Set([face]));
 const marcas={},E={};let emoAtual='',tEmo=0,ult=0;
 return{g,k,cabeca:h,tr,pc,bra,per,cx,anima(o){const t=o.t,dt=Math.min(.06,Math.max(0,t-ult));ult=t;const emo=o.emo||'neutro',F=o.forte===false?.5:1;if(emo!==emoAtual||t<tEmo){emoAtual=emo;tEmo=t;}const te=t-tEmo;
  // postura da emoção, com passagem suave de uma para outra
  const alvo=EMO[emo](t,te,F,k.style==="cap"),kf=dt?1-Math.exp(-dt*12):1;for(const c in alvo)E[c]=E[c]==null?alvo[c]:E[c]+(alvo[c]-E[c])*(ult&&!/tre/.test(c)?kf:1);
  const P={y:0,sy:1,gy:0,lean:E.lean,tw:E.tw,ro:E.ro,hx:E.hx,hy:E.hy,hz:E.hz,py:E.py,a:[[E.a0,E.z0,E.e0],[E.a1,E.z1,E.e1]],l:[[E.ag*.9+E.p0,-E.ag*1.75-E.p0*1.3],[E.ag*.9+E.p1,-E.ag*1.75-E.p1*1.3]],tre:E.tre};
  if(o.modo==='senta'||o.modo==='digita'){const dig=o.modo==='digita';P.l=[[1.3,-1.3],[1.3,-1.3]];P.pe=1;P.lean=lerp(P.lean,dig?-.1:.05,.6);const tap=dig?Math.max(0,Math.sin(t*11)):0,tap2=dig?Math.max(0,Math.sin(t*11+2.4)):0;if(dig||emo==='neutro')P.a=dig?[[.55-tap*.12,.05,1.15],[.55-tap2*.12,.05,1.15]]:[[.32,.08,.7],[.32,.08,.7]];}
  else if(o.mov>0)ANDAR[o.andar||0].f(P,o.fase,o.mov,emo==='neutro'?1:emo==='feliz'||emo==='cansado'?.8:.45);
  P.hx+=o.olha||0;
  if(o.carrega){P.a=[[1.35,.18,.5],[1.35,.18,.5]];}
  if(o.noAr){P.l=[[.62,-.25],[-.4,-.35]];P.pe=0;}
  if(o.bracos!=null){P.a=[[o.bracos,.15,0],[o.bracos,.15,0]];}
  if(o.pulo>=0)PULAR[o.andar||0].f(P,o.pulo,o.mov||0);
  // o pé mais baixo encosta sempre no chão
  if(o.modo==='senta'||o.modo==='digita'){cx.position.set(0,-.24+(o.lift||0),0);cx.scale.set(1,1,1);cx.rotation.y=0;
   tr.rotation.set(P.lean,P.tw,P.ro);pc.rotation.set(P.hx+(o.fala?Math.sin(t*9)*.05:0),P.hy,P.hz);pc.position.y=S+.06-H+P.py;
   bra.forEach((b,i)=>{b.o.rotation.set(P.a[i][0],0,b.x*P.a[i][1]);b.c.rotation.x=P.a[i][2];});per.forEach((l,i)=>{const[a,b]=P.l[i];l.o.rotation.x=a;l.c.rotation.x=b;l.f.rotation.x=-(a+b)*1;});}
  else{
  const alt=P.l.map(([a,b])=>H-P1*Math.cos(a)-(P2-.0)*Math.cos(a+b));cx.position.set(Math.sin(t*71)*.008*P.tre,-Math.min(...alt)+P.y+(o.lift||0),0);cx.scale.set(1/Math.sqrt(P.sy),P.sy,1/Math.sqrt(P.sy));cx.rotation.y=P.gy;
  tr.rotation.set(P.lean,P.tw,P.ro);pc.rotation.set(P.hx+(o.fala?Math.sin(t*9)*.05:0),P.hy,P.hz);pc.position.y=S+.06-H+P.py;
  bra.forEach((b,i)=>{b.o.rotation.set(P.a[i][0],0,b.x*P.a[i][1]);b.c.rotation.x=P.a[i][2];});per.forEach((l,i)=>{const[a,b]=P.l[i];l.o.rotation.x=a;l.c.rotation.x=b;l.f.rotation.x=-(a+b)*(P.pe??.75);});
  }
  const pis=(t*.37+k.pisca)%1<.035,fa=!!o.fala&&Math.sin(t*15)>0,id=[emo,F,pis,fa].join();if(face.userData.id!==id){face.userData.id=id;face.material=caras[id]||(caras[id]=tm(cara(k,emo,F===1,pis,fa),{vc:false,flat:false}));}
  mk.children.forEach(m=>m.visible=false);if(o.marca!==false&&MARCA[emo]){const m=marcas[emo]||(marcas[emo]=marca(emo));if(m.parent!==mk)mk.add(m);m.visible=true;const z=Math.min(1,te*7)*(1+.25*Math.max(0,1-Math.abs(te*7-1.4)));m.scale.setScalar(Math.max(.01,z));m.position.set(-.41-(o.lado||0),.1+P.py+(emo==='triste'||emo==='medo'?-(t*.5%1)*.16:emo==='cansado'?(t*.4%1)*.2:Math.abs(Math.sin(t*4))*.05),0);mk.scale.setScalar(o.simbolo||1);mk.position.y=s.hy+.3-(o.baixa||0);mk.rotation.y=Math.PI-(o.giro||0);m.rotation.y=Math.PI;}
 }};}
/* emoções: corpo. a=ombro para a frente, z=ombro para fora, e=cotovelo, ag=agachado */
const B={lean:0,tw:0,ro:0,hx:0,hy:0,hz:0,py:0,a0:.04,a1:.04,z0:.09,z1:.09,e0:.14,e1:.14,ag:0,p0:0,p1:0,tre:0},sn=Math.sin,ab=Math.abs;
export const EMO={
 neutro:(t,e,F)=>({...B,py:sn(t*2)*.006,hy:sn(t*.6)*.14,a0:.04+sn(t*2)*.03,a1:.04-sn(t*2)*.03}),
 feliz:(t,e,F)=>({...B,ag:.12+.12*F*sn(t*8),lean:.06*F,hx:.1*F,hz:sn(t*4)*.12*F,ro:sn(t*4)*.05*F,a0:.5*F+.35*F*sn(t*8),a1:.5*F+.35*F*sn(t*8),e0:.3+1.5*F,e1:.3+1.5*F,z0:.25*F+.05,z1:.25*F+.05}),
 rindo:(t,e,F)=>({...B,lean:.2*F+sn(t*15)*.05*F,hx:.32*F+sn(t*15)*.07*F,py:ab(sn(t*7.5))*.012,ag:.1*F,a0:.5*F,z0:-.3*F,e0:1.65*F,a1:.45*F,z1:-.25*F,e1:1.6*F,hz:sn(t*2)*.08}),
 encantado:(t,e,F)=>({...B,ro:sn(t*2.4)*.08*F,hz:sn(t*2.4)*.16*F+.08,hx:.08,a0:.95*F,a1:.95*F,z0:-.42*F,z1:-.42*F,e0:1.75*F,e1:1.75*F,p1:.35*F*Math.max(0,sn(t*1.2))}),
 espanto:(t,e,F)=>({...B,py:.05*F*Math.max(0,1-e*1.5)+.012*F,lean:.2*F,hx:-.02,a0:1.15*F,a1:1.15*F,z0:.32*F,z1:.32*F,e0:1.95*F,e1:1.95*F,p0:-.12*F,p1:.12*F,tre:.25*F}),
 medo:(t,e,F)=>({...B,ag:.36*F,lean:-.1*F,hx:.12*F,hy:sn(t*2.2)*.4*F,a0:.95*F,a1:.95*F,z0:-.34*F,z1:-.34*F,e0:2.05*F,e1:2.05*F,py:-.02*F,tre:F}),
 raiva:(t,e,F)=>({...B,lean:-.2*F,hx:.06*F,a0:-.25*F,a1:-.25*F,z0:.42*F,z1:.42*F,e0:.75*F,e1:.75*F,p0:.75*F*Math.max(0,sn(t*7))**3,p1:.75*F*Math.max(0,-sn(t*7))**3,ag:.08,tre:.7*F,py:.0}),
 triste:(t,e,F,k_cap)=>({...B,lean:-.26*F,hx:(k_cap?.02:-.14)*F+sn(t*1.6)*.04,py:-.02*F,a0:.3*F,a1:.3*F,e0:.1,e1:.1,z0:.02,z1:.02,ro:sn(t*1.1)*.03,ag:.07*F}),
 pensando:(t,e,F)=>({...B,hx:.12*F,hy:-.3*F,hz:.14*F,ro:.04,a1:.85*F,z1:-.42*F,e1:2.1*F,a0:.5*F,z0:-.62*F,e0:1.5*F,p0:.1+.12*sn(t*3)}),
 cansado:(t,e,F)=>{const c=(t*.35)%1,n=c<.75?c/.75:1-(c-.75)*4;return{...B,lean:-.15*F-.1*n*F,hx:-.42*n*F,hz:.1*F,a0:.22*F,a1:.22*F,z0:.03,z1:.03,ag:.12*F,ro:sn(t*.9)*.05*F};}};
/* jeitos de andar: fase em radianos, m de 0 a 1, b quanto o braço obedece */
const passo=(P,f,m,b,{A,K,bra,cot,tw=0,ro=0,lean=0,cab=0,z=0,pe=.75})=>{for(let i=0;i<2;i++){const x=f+i*Math.PI;P.l[i]=[lerp(P.l[i][0],A*sn(x)+K*.2*Math.max(0,Math.cos(x)),m),lerp(P.l[i][1],-.06-K*Math.max(0,Math.cos(x)),m)];const M=m*b;P.a[i][0]=lerp(P.a[i][0],-bra*sn(x)+cot*.12,M);P.a[i][2]=lerp(P.a[i][2],cot+cot*.3*Math.max(0,-sn(x)),M);P.a[i][1]=lerp(P.a[i][1],.08+z,M);}P.lean+=lean*m;P.tw+=sn(f)*tw*m;P.hy-=sn(f)*tw*.8*m;P.ro+=Math.cos(f)*ro*m;P.hz-=Math.cos(f)*(ro*.7+cab)*m;P.pe=pe;};
export const ANDAR=[
 {nome:'Natural',v:8.6,A:.5,f:(P,f,m,b)=>passo(P,f,m,b,{A:.5,K:.95,bra:.48,cot:.35,tw:.12,ro:.025,lean:-.03})},
 {nome:'Saltitante',v:8.8,A:.56,f:(P,f,m,b)=>{passo(P,f,m,b,{A:.56,K:1.35,bra:.8,cot:.95,tw:.12,cab:.09,z:.12});const s=ab(Math.cos(f));P.y+=s*.1*m;P.sy*=1+(s-.45)*.09*m;P.hx+=(.5-s)*.14*m;}},
 {nome:'PS1 travado',v:8,A:.5,duro:1,f:(P,f,m,b)=>{f=Math.round(f/(Math.PI/4))*(Math.PI/4);passo(P,f,m,b,{A:.55,K:.22,bra:.6,cot:.05,pe:0});}},
 {nome:'Gingado',v:6.8,A:.44,f:(P,f,m,b)=>{passo(P,f,m,b,{A:.44,K:.75,bra:.42,cot:.3,tw:.3,ro:.13,lean:.07,z:.16});P.hx-=.03*m;P.y+=ab(sn(f))*.012*m;}},
 {nome:'Apressado',v:13,A:.66,f:(P,f,m,b)=>{passo(P,f,m,b,{A:.66,K:1.55,bra:.95,cot:1.5,tw:.16,lean:-.24});P.hx+=.16*m;P.y+=ab(Math.cos(f))*.05*m;}}];
const S2=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);},agacha=(P,c)=>{P.l=P.l.map(([a,b])=>[a*(1-c)+c*.95,b*(1-c)-c*1.8]);P.lean-=c*.3;P.hx+=c*.2;P.pe=1;};
// u vai de 0 a 1; ini e fim são a hora de sair e de tocar o chão
const salto=(P,u,{ini,fim,h,c0=.55,c1=.5})=>{const ar=u>ini&&u<fim,v=ar?(u-ini)/(fim-ini):0;if(ini>.03)agacha(P,c0*S2(0,ini*.7,u)*(1-S2(ini*.72,ini+.06,u)));agacha(P,c1*S2(fim-.02,fim+.07,u)*(1-S2(fim+.09,1,u)));P.y+=ar?h*4*v*(1-v):0;return ar?Math.sin(v*Math.PI):0;},br=(P,w,a,z,e)=>{for(const q of P.a){q[0]=lerp(q[0],a,w);q[1]=lerp(q[1],z,w);q[2]=lerp(q[2],e,w);}};
export const PULAR=[
 {T:.95,f:(P,u)=>{br(P,S2(0,.14,u)*(1-S2(.17,.24,u)),-.75,.15,.2);const k=salto(P,u,{ini:.2,fim:.76,h:.52});br(P,k,2.1,.35,.5);P.l=P.l.map(([a,b],i)=>[a+k*(i?.55:.2),b-k*(i?.95:.5)]);P.hx+=k*.12;}},
 {T:1,f:(P,u)=>{const k=salto(P,u,{ini:.24,fim:.76,h:.68,c0:.7,c1:.65});br(P,k,.3,2.2,.25);P.l=P.l.map(([a,b],i)=>[a+k*.5,b-k*1.15]);const v=u<.24?-S2(0,.17,u)*(1-S2(.18,.25,u))*.24:u<.76?ab(u-.5)*.75-.03:-(1-S2(.8,1,u))*.26*S2(.75,.8,u);P.sy*=1+v;}},
 {T:.66,duro:1,f:(P,u)=>{u=Math.floor(u*8)/8+.001;if(u<.99){P.y+=.5*4*u*(1-u);P.l=[[.62,-.25],[-.4,-.35]];P.a=[[-.9,.25,.1],[1.5,.25,.1]];P.pe=0;}}},
 {T:1.1,f:(P,u)=>{const k=salto(P,u,{ini:.22,fim:.78,h:.62,c0:.6});P.gy=S2(.2,.76,u)*Math.PI*2;P.a[1]=[lerp(P.a[1][0],2.95,k),lerp(P.a[1][1],.1,k),lerp(P.a[1][2],.15,k)];P.a[0]=[lerp(P.a[0][0],.5,k),lerp(P.a[0][1],.35,k),lerp(P.a[0][2],1.7,k)];P.l=P.l.map(([a,b],i)=>[a+k*(i?.1:.75),b-k*(i?.2:1.5)]);}},
 {T:.72,f:(P,u)=>{const k=salto(P,u,{ini:.08,fim:.84,h:.42,c0:.25,c1:.35});P.l=[[lerp(P.l[0][0],.95,k),lerp(P.l[0][1],-.35,k)],[lerp(P.l[1][0],-.7,k),lerp(P.l[1][1],-.7,k)]];P.a=[[lerp(P.a[0][0],-.9,k),.25,1.1],[lerp(P.a[1][0],1.4,k),.25,1.1]];P.lean-=k*.12;P.hx+=k*.12;}}];

/* ---------- compatível com o resto do jogo ---------- */
export const GIRO={up:0,down:Math.PI,left:Math.PI/2,right:-Math.PI/2};
// completa a ficha: o jogo só manda roupa, cabelo e pele
const cinza=c=>{const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),a=Math.max(r,g,b),z=Math.min(r,g,b);return a>140&&a-z<26;};
const ficha=k=>{const o={shirt:'#8a6aa5',hair:'#4b3020',skin:'#e8b991',shoes:'#e9e2d0',...k};if(o.velho==null)o.velho=cinza(o.hair);if(o.mulher==null)o.mulher=o.style==='long'||o.style==='bun';if(!o.cap)o.cap='#e36c3e';if(o.hood&&!o.gola)o.gola=tom(o.shirt,.8);o.pisca=[...(o.shirt+o.hair+o.skin)].reduce((n,c)=>(n*31+c.charCodeAt(0))%997,7)/997;return o;};
// cabeça solta, no centro, com a emoção pedida
export function cabeca(k,emo='neutro'){k=ficha(k);const h=cabecaG(k,E0);h.position.set(0,0,0);if(emo!=='neutro')h.children[0].material=tm(cara(k,emo,false,false,false),{vc:false,flat:false});return h;}
// pose({dir,giro,move,t,modo:'anda'|'senta'|'digita',lift,fala,bracos,carrega,olha,emo}); quem anda usa o passo travado e a emoção é a discreta
export function boneco(k,sombra=true){const p=pessoa(ficha(k),sombra);return{...p,pose(o){const t=o.t||0,giro=o.giro??GIRO[o.dir]??0;p.g.rotation.y=giro;p.anima({t,giro,andar:2,mov:o.move?1:0,fase:t*8,pulo:o.pulo??-1,modo:o.modo,carrega:o.carrega,bracos:o.bracos||null,noAr:o.noAr,fala:o.fala,olha:o.olha,lift:o.lift||0,simbolo:o.simbolo,baixa:o.baixa,lado:o.lado,emo:EMO[o.emo]?o.emo:'neutro',forte:false,marca:o.marca});}};}
