// Protótipo low poly do quarto. Unidades: 1 = um quadradinho do quarto atual (8 x 8).
import * as T from 'three';
export {T};
export const U={ps:{value:0},res:{value:new T.Vector2(320,180)},time:{value:0}};
const texs=[];
// materiais: Lambert facetado, com tremor de vértice e poucas cores no modo PS1
export function mat(o={}){const m=new (o.basic?T.MeshBasicMaterial:T.MeshLambertMaterial)({vertexColors:o.vc!==false,map:o.map||null,transparent:!!o.transparent,opacity:o.opacity??1,side:o.side||T.FrontSide,alphaTest:o.alphaTest||0,depthWrite:o.depthWrite!==false,...(o.basic?{}:{flatShading:o.flat!==false,emissive:o.emissive||0,emissiveIntensity:o.ei??1})});
 if(o.color)m.color.set(o.color);
 m.onBeforeCompile=s=>{s.uniforms.uPs=U.ps;s.uniforms.uRes=U.res;
  s.vertexShader='uniform float uPs;uniform vec2 uRes;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(uPs>.5){vec2 g=uRes*.5;gl_Position.xy=floor(gl_Position.xy/gl_Position.w*g+.5)/g*gl_Position.w;}');
  s.fragmentShader='uniform float uPs;\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(uPs>.5){vec2 q=mod(floor(gl_FragCoord.xy),4.);float b=mod(q.x*2.+q.y*3.+floor(q.x*.5)*5.+floor(q.y*.5)*9.,16.)/16.-.47;gl_FragColor.rgb=floor(gl_FragColor.rgb*32.+.5+b*.8)/32.;}');};
 return m;}
export const M=mat(),MD=mat({side:T.DoubleSide});
export function rng(s){return()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296;};}
export function tex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;texs.push(t);return t;}
export function setPs(on){U.ps.value=on?1:0;texs.forEach(t=>{t.magFilter=on?T.NearestFilter:T.LinearFilter;t.needsUpdate=true;});}
// pinta os vértices: base mais escura, como sombra assada na malha
export function paint(geo,col,ao=.22){const p=geo.attributes.position,c=new T.Color(col),a=new Float32Array(p.count*3);geo.computeBoundingBox();const {min,max}=geo.boundingBox,h=max.y-min.y||1;for(let i=0;i<p.count;i++){const k=1-ao*(1-(p.getY(i)-min.y)/h);a[i*3]=c.r*k;a[i*3+1]=c.g*k;a[i*3+2]=c.b*k;}geo.setAttribute('color',new T.BufferAttribute(a,3));return geo;}
export function mesh(geo,col,x=0,y=0,z=0,o={}){if(col!=null)paint(geo,col,o.ao);const m=new T.Mesh(geo,o.mat||M);m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;return m;}
// caixa apoiada no chão: canto (x,z), largura, altura, profundidade. b = quanto o topo afina
export function box(x,y,z,w,h,d,col,o={}){const g=new T.BoxGeometry(w,h,d);if(o.b){const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*(1-o.b));p.setZ(i,p.getZ(i)*(1-o.b));}g.computeVertexNormals();}return mesh(g,col,x+w/2,y+h/2,z+d/2,o);}
export const cyl=(x,y,z,r1,r2,h,n,col,o)=>mesh(new T.CylinderGeometry(r1,r2,h,n),col,x,y+h/2,z,o);
export const ball=(x,y,z,r,col,o={})=>{const m=mesh(new T.SphereGeometry(r,o.a||8,o.v||6),col,x,y,z,o);if(o.s)m.scale.set(...o.s);return m;};
export const group=(x,y,z,...k)=>{const g=new T.Group();g.position.set(x,y,z);k.flat().forEach(i=>g.add(i));return g;};
const noise=(g,w,h,n,cols,r)=>{for(let i=0;i<n;i++){g.fillStyle=cols[r()*cols.length|0];g.fillRect(r()*w|0,r()*h|0,1+(r()*2|0),1);}};

/* ---------- modelos ---------- */
export function headphones(c1='#ffffff',c2='#ff7a3d'){const g=new T.Group();
 g.add(mesh(new T.TorusGeometry(.62,.075,5,12,Math.PI),c1,0,.1,0,{ao:.1}));g.add(mesh(new T.TorusGeometry(.56,.05,4,12,Math.PI*.7),'#20566f',0,.1,0,{ao:0,r:[0,0,Math.PI*.15]}));
 for(const s of [-1,1]){const k=new T.Group();k.position.set(s*.62,-.08,0);k.rotation.z=s*.1;
  k.add(mesh(new T.BoxGeometry(.09,.4,.16),c1,0,.12,0));
  k.add(mesh(new T.CylinderGeometry(.27,.32,.16,10).rotateZ(-s*Math.PI/2),c2,s*.07,-.16,0,{ao:.18}));
  k.add(mesh(new T.CylinderGeometry(.15,.17,.05,8).rotateZ(-s*Math.PI/2),c1,s*.17,-.16,0,{ao:0}));
  k.add(mesh(new T.CylinderGeometry(.27,.22,.14,10).rotateZ(-s*Math.PI/2),'#2b3b5c',-s*.08,-.16,0,{ao:.2}));g.add(k);}
 return g;}
export function faceTex(o){return tex(64,64,(g)=>{g.clearRect(0,0,64,64);
  const eye=(x)=>{g.fillStyle='#fff';g.fillRect(x-5,26,10,11);g.fillStyle=o.eye;g.fillRect(x-3,26,7,11);g.fillStyle='#1b2338';g.fillRect(x-1,28,4,7);g.fillStyle='#fff';g.fillRect(x-2,27,3,3);g.fillStyle='#3a2430';g.fillRect(x-6,24,12,3);};
  eye(19);eye(45);g.fillStyle=o.brow;g.fillRect(13,17,12,3);g.fillRect(39,17,12,3);g.fillStyle=o.shade;g.fillRect(31,38,3,4);g.fillStyle=o.cheek;g.fillRect(8,41,9,4);g.fillRect(47,41,9,4);
  g.fillStyle='#a8413c';g.fillRect(26,47,12,3);g.fillRect(24,45,3,3);g.fillRect(37,45,3,3);});}
export function head(o){const g=new T.Group();
 g.add(ball(0,0,0,.5,o.skin,{a:10,v:8,s:[1,1.06,.96],ao:.1}));for(const s of [-1,1])g.add(ball(s*.49,-.06,0,.1,o.skin,{a:5,v:4}));
 if(o.face){const f=new T.CylinderGeometry(.515,.45,.82,10,1,true,-.95,1.9),m=new T.Mesh(f,mat({vc:false,map:faceTex(o),transparent:true,alphaTest:.3}));m.position.y=-.02;m.position.z=.0;g.add(m);}
 const hair=mesh(new T.SphereGeometry(.56,9,6,0,Math.PI*2,0,Math.PI*.56),o.hair,0,.05,-.05,{ao:.25,mat:MD});hair.rotation.x=-.28;g.add(hair);
 if(o.long){g.add(mesh(new T.CylinderGeometry(.54,.42,.8,8,1,true,Math.PI*.6,Math.PI*.8),o.hair,0,-.3,-.03,{ao:.3,mat:MD}));}
 if(o.fringe)for(let i=0;i<5;i++){const a=-.8+i*.4;g.add(mesh(new T.ConeGeometry(.15,.3,4),o.hair,Math.sin(a)*.47,.27,Math.cos(a)*.47,{r:[Math.PI-.15,0,-a*.2],ao:0}));}
 if(o.hat){g.add(mesh(new T.SphereGeometry(.6,9,5,0,Math.PI*2,0,Math.PI*.46),o.hat,0,.12,-.05,{ao:.15}));g.add(mesh(new T.CylinderGeometry(.61,.6,.17,9),o.hat2,0,.13,-.05,{ao:0,r:[-.1,0,0]}));g.add(ball(0,.74,-.07,.13,o.hat2,{a:5,v:4}));}
 return g;}
export function marina(){const h=head({skin:'#f2b98f',shade:'#d9946c',cheek:'#f59a86',eye:'#2f8f83',brow:'#6e3f28',hair:'#7a4527',long:true,face:true,hat:'#ff8a5c',hat2:'#ffd86b'});
 return group(0,0,0,h,cyl(0,-.78,-.02,.15,.17,.36,7,'#dc9c72'),mesh(new T.CylinderGeometry(.34,.62,.75,8),'#2fb7c4',0,-1.08,-.04,{ao:.2}),mesh(new T.TorusGeometry(.26,.07,4,8).rotateX(Math.PI/2),'#fff4d8',0,-.72,-.02));}
function founder(){const g=new T.Group(),sk='#e8a983',sh='#ff9a3d';
 g.add(mesh(new T.CylinderGeometry(.27,.31,.72,8),sh,0,1.0,0,{ao:.25}));g.add(cyl(0,1.34,0,.1,.12,.14,6,sk));
 const h=head({skin:sk,hair:'#6b3b26'});h.scale.setScalar(.66);h.position.set(0,1.74,0);
 for(let i=0;i<5;i++)h.add(mesh(new T.ConeGeometry(.2,.38,4),'#7d4a2e',[-.3,.3,0,-.15,.2][i],[.38,.36,.52,.1,.05][i],[-.32,-.3,-.22,-.55,-.55][i],{r:[-1.2-i*.12,0,[.5,-.5,0,.2,-.2][i]],ao:0}));
 const hp=headphones('#ffffff','#35c3d6');hp.scale.setScalar(.92);hp.position.set(0,.04,0);h.add(hp);g.add(h);g.userData.head=h;
 g.userData.arms=[-1,1].map(s=>{const a=group(s*.31,1.24,0,mesh(new T.CylinderGeometry(.1,.085,.42,6),sh,0,-.17,-.05,{r:[.35,0,s*.12]}),mesh(new T.CylinderGeometry(.065,.06,.46,6),sk,-s*.04,-.33,-.3,{r:[1.45,0,0]}),ball(-s*.06,-.31,-.54,.085,sk,{a:6,v:4}));g.add(a);return a;});
 for(const s of [-1,1])g.add(mesh(new T.CylinderGeometry(.13,.11,.55,6),'#3f7fc4',s*.15,.66,-.25,{r:[1.5,0,0]}),mesh(new T.CylinderGeometry(.1,.09,.5,6),'#3f7fc4',s*.15,.36,-.52));
 return g;}
function chair(){const g=new T.Group();g.add(cyl(0,.42,0,.36,.34,.12,8,'#20566f'));g.add(cyl(0,.1,0,.05,.05,.34,5,'#8fa3ad'));for(let i=0;i<5;i++){const a=i*Math.PI*.4;g.add(mesh(new T.BoxGeometry(.36,.06,.09),'#3c5068',Math.cos(a)*.18,.08,Math.sin(a)*.18,{r:[0,-a,0]}));}
 g.add(mesh(new T.BoxGeometry(.6,.52,.1),'#2c7f98',0,.9,.38,{r:[.12,0,0],ao:.25}));return g;}
export function palm(h=3.4,lean=.5,seed=1){const g=new T.Group(),r=rng(seed);let x=0,y=0;for(let i=0;i<6;i++){const s=h/6;g.add(mesh(new T.CylinderGeometry(.13-.012*i,.17-.012*i,s*1.08,6),i%2?'#b98a57':'#a57848',x+lean*.08*i,y+s/2,0,{r:[0,0,-lean*.07*i]}));x+=lean*.085*i;y+=s*.98;}
 const top=new T.Group();top.position.set(x+.1,y,0);for(let i=0;i<9;i++){const a=i/9*Math.PI*2+r()*.3,L=1.5+r()*.5,W=.34,pos=[],n=4,col=[];const c1=new T.Color(i%2?'#4fb548':'#2f9a52'),c2=new T.Color('#c6e25a');
   const pt=k=>[L*k,Math.sin(k*2.6)*.42-k*k*.85];for(let j=0;j<n;j++){const a0=j/n,a1=(j+1)/n,w0=W*Math.sin(Math.PI*(.12+.8*a0)),w1=W*Math.sin(Math.PI*(.12+.88*a1))*(j===n-1?.1:1),[x0,y0]=pt(a0),[x1,y1]=pt(a1);
    for(const s of [-1,1]){const q=[[x0,y0,0],[x1,y1,0],[x1,y1-.12,s*w1],[x0,y0,0],[x1,y1-.12,s*w1],[x0,y0-.12,s*w0]];(s>0?q.reverse():q).forEach(p=>{pos.push(...p);const c=c1.clone().lerp(c2,p[0]/L*.6).multiplyScalar(p[2]?1:.82);col.push(c.r,c.g,c.b);});}}
   const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setAttribute('color',new T.Float32BufferAttribute(col,3));ge.computeVertexNormals();const m=new T.Mesh(ge,MD);m.rotation.y=a;m.castShadow=true;top.add(m);}
 for(let i=0;i<3;i++)top.add(ball(Math.cos(i*2.1)*.17,-.12,Math.sin(i*2.1)*.17,.13,'#8a5a34',{a:6,v:5}));g.add(top);g.userData.top=top;return g;}
function bush(s,c1,c2,seed){const g=new T.Group(),r=rng(seed);for(let i=0;i<4;i++)g.add(ball((r()-.5)*.7*s,.22*s+r()*.15,(r()-.5)*.6*s,(.3+r()*.16)*s,i%2?c1:'#3fa04e',{a:6,v:5,ao:.4}));if(c2)for(let i=0;i<7;i++){const a=r()*6.3,d=.45*s;g.add(mesh(new T.ConeGeometry(.11,.08,5),c2,Math.cos(a)*d*r(),.5*s+r()*.18*s,Math.sin(a)*d,{ao:0,r:[.3,0,.2]}));}return g;}
export const surfboard=()=>{const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.36,.5,.33,1.4);s.quadraticCurveTo(.28,2.2,0,2.6);s.quadraticCurveTo(-.28,2.2,-.33,1.4);s.quadraticCurveTo(-.36,.5,0,0);const ge=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false,curveSegments:4});const g=new T.Group();g.add(mesh(ge,'#fff6dc',0,0,0,{ao:.05}));g.add(box(-.06,.12,.07,.12,2.25,.012,'#ff6f4d',{ao:0}));g.add(box(-.32,1.2,.072,.64,.26,.014,'#23b5c9',{ao:0}));g.add(box(-.31,1.5,.072,.62,.1,.014,'#ffcf4a',{ao:0}));return g;};

/* ---------- cena ---------- */
export function build(){const S=new T.Scene();S.background=new T.Color('#27b3cf');const A={};// A = o que anima
 const add=(...o)=>{o.flat().forEach(i=>S.add(i));return o[0];},r=rng(7);
 // luzes
 S.add(new T.HemisphereLight('#d9f4ff','#e8b98a',1.75));const sun=new T.DirectionalLight('#ffe3ae',2.5);sun.position.set(-5,11,8);sun.target.position.set(4,0,4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:32});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
 const lamp=new T.PointLight('#ffb45a',3.2,4,1.6);lamp.position.set(5.65,1.5,1);S.add(lamp);
 // texturas
 const wood=tex(64,64,(g,w,h)=>{const c=['#d99a5b','#cf8d50','#e0a566','#c98548'];for(let i=0;i<8;i++){g.fillStyle=c[(i*3)%4];g.fillRect(0,i*8,w,8);const j=(i*23)%64;g.fillStyle=c[(i*3+1)%4];g.fillRect(j,i*8,30,8);g.fillStyle='#a96a38';g.fillRect(0,i*8+7,w,1);g.fillRect(j,i*8,1,8);g.fillRect((j+30)%64,i*8,1,8);g.fillStyle='#edb87c';g.fillRect(0,i*8,w,1);}noise(g,w,h,110,['#c27f45','#e8b071'],r);},2,2);
 const wallT=tex(64,64,(g,w,h)=>{g.fillStyle='#fdebc8';g.fillRect(0,0,w,h);noise(g,w,h,160,['#f9e2b6','#fff3d8'],r);for(let y=0;y<2;y++)for(let x=0;x<2;x++){const X=x*32+(y?16:0)+8,Y=y*32+10;g.fillStyle='#f7d6a4';for(const[a,b]of[[0,-3],[3,0],[0,3],[-3,0]])g.fillRect(X+a,Y+b,3,3);g.fillStyle='#fbbf8a';g.fillRect(X,Y,3,3);}},4,1.4);
 const bead=tex(32,32,(g,w,h)=>{g.fillStyle='#46bfc6';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){g.fillStyle='#6fd6d6';g.fillRect(i*8+1,0,2,h);g.fillStyle='#2f9daa';g.fillRect(i*8+7,0,1,h);}},8,1);
 const sandT=tex(64,64,(g,w,h)=>{g.fillStyle='#f6dfa6';g.fillRect(0,0,w,h);noise(g,w,h,260,['#eed08e','#fdedc4','#e8c680'],r);},8,8),grassT=tex(64,64,(g,w,h)=>{g.fillStyle='#7fca4f';g.fillRect(0,0,w,h);noise(g,w,h,320,['#6ab944','#97d95f','#5dac42'],r);for(let i=0;i<9;i++){g.fillStyle=i%2?'#fff2a8':'#ffb3c4';g.fillRect(r()*62|0,r()*62|0,2,2);}},6,8);
 const seaT=tex(64,64,(g,w,h)=>{g.fillStyle='#22b4cc';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){g.fillStyle=['#49cfdc','#1b9fbf','#8be8e6'][i%3];g.fillRect(r()*64|0,r()*64|0,4+r()*9,1+(i%2));}},5,5);A.sea=seaT;
 const plane=(w,d,m,x,y,z)=>{const p=new T.Mesh(new T.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);p.receiveShadow=true;S.add(p);return p;};
 const tm=(map,o={})=>mat({vc:false,map,...o});
 // lá fora: mar e areia à esquerda, jardim à direita
 plane(60,60,tm(seaT),-20,-.75,4);
 const shore=(off,col,y,m)=>{const pts=[];for(let i=0;i<=16;i++)pts.push(new T.Vector2(-3.95+off+Math.sin(i*1.1)*.4+Math.sin(i*.47)*.5,-12+i*2));const s=new T.Shape([...pts,new T.Vector2(11,20),new T.Vector2(11,-12)]),g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/16,uv.getY(i)/16);const p=new T.Mesh(g,m||mat({vc:false,color:col,side:T.DoubleSide}));p.position.y=y;p.receiveShadow=true;S.add(p);return p;};
 A.foam=[shore(-1.05,'#7fe3e0',-.7),shore(-.5,'#fdffff',-.66)];shore(-.15,'#e3c07e',-.6);const sm=tm(sandT,{side:T.DoubleSide});shore(.35,null,-.54,sm);
 plane(24,40,tm(grassT),20.2,-.4,4);for(let i=0;i<15;i++)add(ball(8.3+Math.sin(i*2.3)*.18,-.44,-6+i*1.5,.62,'#86cf55',{a:7,v:4,s:[1,.18,1.3],ao:0}));
 // casa: paredes cortadas, como no quarto atual
 const fl=plane(8,8,tm(wood),4,0,4);fl.receiveShadow=true;add(box(-.3,-.75,-.3,8.6,.73,8.6,'#e9cfa0',{ao:.3}));
 const WH=3.55,wall=new T.Mesh(new T.PlaneGeometry(8,WH-1.15),mat({vc:false,map:wallT,emissive:'#6b4a2c',ei:.55}));wall.position.set(4,1.15+(WH-1.15)/2,0);wall.receiveShadow=true;S.add(wall);
 const bd=new T.Mesh(new T.PlaneGeometry(8,1.1),tm(bead));bd.position.set(4,.55,.01);bd.receiveShadow=true;S.add(bd);add(box(0,1.08,0,8,.1,.09,'#ffffff',{ao:0}),box(0,0,0,8,.14,.07,'#ffffff',{ao:0}));
 add(box(-.3,-.02,-.3,8.6,WH+.02,.28,'#fff1d2',{ao:.15,cast:false}),box(-.36,WH,-.38,8.72,.14,.5,'#f07a4a',{ao:0,cast:false}));
 add(box(-.3,-.02,0,.3,.62,2.05,'#fff1d2'),box(-.3,-.02,3.35,.3,.62,4.95,'#fff1d2'),box(8,-.02,0,.3,.62,8.3,'#fff1d2'),box(0,-.02,8,8,.3,.3,'#fff1d2'));
 add(box(-.34,.6,0,.38,.09,2.05,'#46bfc6',{ao:0}),box(-.34,.6,3.35,.38,.09,4.99,'#46bfc6',{ao:0}),box(7.96,.6,0,.38,.09,8.34,'#46bfc6',{ao:0}),box(0,.28,7.98,8,.07,.34,'#46bfc6',{ao:0}));
 // porta aberta para o deck
 add(box(-.12,0,2.05,.1,.05,1.3,'#b77a45'),mesh(new T.BoxGeometry(1.15,1.7,.08),'#ff8f5a',-.72,.85,2.08,{r:[0,.25,0]}),ball(-1.15,.85,2.25,.06,'#ffd45a',{a:5,v:4}));
 for(let i=0;i<9;i++)add(box(-2.75+i*.28,-.42,1.35,.25,.2,2.7,i%2?'#d8a066':'#cb9158',{ao:.2}));for(let i=0;i<3;i++)add(mesh(new T.CylinderGeometry(.28,.3,.06,7),'#d9c6a0',-3.3-i*.55,-.5,2.7+Math.sin(i*2)*.22,{cast:false}));
 // janela com vista para o mar
 {const v=tex(96,64,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,40);s.addColorStop(0,'#3fa9f0');s.addColorStop(1,'#c9f2f5');g.fillStyle=s;g.fillRect(0,0,w,40);g.fillStyle='#fff';for(const[x,y,q]of[[12,14,14],[20,10,12],[26,15,13],[62,20,12],[70,17,12],[78,21,10]]){g.beginPath();g.ellipse(x,y,q*.6,q*.36,0,0,7);g.fill();}g.fillStyle='#1fa3c6';g.fillRect(0,38,w,26);g.fillStyle='#48d0d9';g.fillRect(0,47,w,17);g.fillStyle='#fff';for(let i=0;i<14;i++)g.fillRect(r()*w|0,40+r()*14|0,3+r()*5,1);g.fillStyle='#4aa36b';g.beginPath();g.moveTo(52,39);g.lineTo(64,28);g.lineTo(74,33);g.lineTo(84,25);g.lineTo(96,35);g.lineTo(96,39);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(34,42);g.lineTo(34,30);g.lineTo(42,42);g.fill();g.fillStyle='#f05c3c';g.fillRect(31,42,13,2);g.fillStyle='#f6dfa6';g.fillRect(0,57,w,7);});
  const p=new T.Mesh(new T.PlaneGeometry(1.86,1.5),mat({basic:true,vc:false,map:v}));p.position.set(1.72,2.2,.03);S.add(p);
  for(const [x,y,w,h]of[[.72,1.38,2,.12],[.72,2.92,2,.12],[.72,1.4,.1,1.6],[2.62,1.4,.1,1.6],[1.68,1.45,.08,1.5],[.76,2.2,1.9,.07]])add(box(x,y,.02,w,h,.1,'#ffffff',{ao:0}));add(box(.62,1.28,0,2.2,.1,.28,'#ffffff',{ao:0}));
  A.curt=[.38,2.6].map((x,k)=>{const g=new T.PlaneGeometry(.52,1.95,6,3);const pp=g.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,(Math.round((pp.getX(i)/.52+.5)*6)%2?.09:0));g.computeVertexNormals();const m=mesh(g,'#ff7d52',x+.26,2.14,.17,{ao:.2,mat:MD});S.add(m);return m;});add(mesh(new T.CylinderGeometry(.035,.035,3,6).rotateZ(Math.PI/2),'#c98548',1.72,3.14,.18),ball(.2,3.14,.18,.08,'#ffd45a',{a:6,v:4}),ball(3.24,3.14,.18,.08,'#ffd45a',{a:6,v:4}));
  // mancha de sol no chão
  const sg=new T.BufferGeometry();const q=(x0,x1,z0,z1)=>{const k=.55;return[[x0+z0*k,z0],[x0+z1*k,z1],[x1+z1*k,z1],[x0+z0*k,z0],[x1+z1*k,z1],[x1+z0*k,z0]].flatMap(([x,z])=>[x,.012,z]);};sg.setAttribute('position',new T.Float32BufferAttribute([...q(.75,1.55,.9,1.8),...q(1.7,2.5,.9,1.8),...q(.75,1.55,1.92,2.8),...q(1.7,2.5,1.92,2.8)],3));const sp=new T.Mesh(sg,new T.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}));sp.position.x=.1;S.add(sp);}
 // mural de cortiça: vira a tela de projetar
 {const cork=tex(128,64,(g,w,h)=>{g.fillStyle='#e0ab70';g.fillRect(0,0,w,h);noise(g,w,h,900,['#d9a064','#e8b880','#d3985b'],r);},3,3),W=2.95,H=1.35,x=3.35,y=1.98,B=group(x+W/2,y+H/2,.03);A.board=B;B.userData={W,H};
  const c=new T.Mesh(new T.PlaneGeometry(W,H),tm(cork));c.position.z=.03;c.receiveShadow=true;B.add(c);const fm=mat({emissive:'#ffffff',ei:.28}),f=(a,b,w,h,col)=>B.add(box(a,b,0,w,h,.1,col,{ao:.12,mat:fm}));f(-W/2-.06,H/2-.05,W+.12,.11,'#ffffff');f(-W/2-.06,-H/2-.06,W+.12,.11,'#ffffff');f(-W/2-.06,-H/2,.11,H,'#f1f7f5');f(W/2-.05,-H/2,.11,H,'#f1f7f5');
  const P=new T.Group();A.papers=P;const pap=(px,py,w,h,col,rz,pin)=>{const p=mesh(new T.BoxGeometry(w,h,.015),col,px,py,.05,{ao:0,r:[0,0,rz]});P.add(p,ball(px,py+h/2-.06,.08,.045,pin,{a:6,v:4}));return p;};
  pap(-1.1,.05,.5,.85,'#ffffff',.04,'#ff5d4a');P.add(box(-1.33,.32,.055,.46,.1,.01,'#23b5c9',{ao:0}),box(-1.27,.05,.055,.2,.2,.01,'#f2b98f',{ao:0}));for(let i=0;i<3;i++)P.add(box(-1.27,-.05-i*.1,.055,.34,.035,.01,'#b9ccd2',{ao:0}));
  pap(-.32,.08,.78,.78,'#2f86dc',0,'#ffcf4a');for(let i=0;i<3;i++)for(let j=0;j<3;j++)P.add(box(-.67+i*.24,-.27+j*.24,.055,.22,.22,.012,(i+j)%3===1&&j?['#ff7d52','#ffcf4a','#4fc78a'][i]:'#5aa9f0',{ao:0}));
  pap(.42,.28,.4,.36,'#fff2b0',-.06,'#4fc78a');pap(1.08,-.02,.52,.95,'#ffffff',-.03,'#ff7d9c');P.add(mesh(new T.TorusGeometry(.12,.025,4,8,Math.PI),'#35586f',1.08,.18,.07,{ao:0}),box(.93,.08,.06,.07,.12,.03,'#ff7d52'),box(1.16,.08,.06,.07,.12,.03,'#ff7d52'));[['#cc79a7',.3],['#56b4e9',.22],['#e69f00',.35]].forEach(([c2,w],i)=>P.add(box(.9,-.1-i*.1,.055,w,.05,.01,c2,{ao:0})));
  pap(.4,-.36,.3,.3,'#b9f0d6',.08,'#ff5d4a');B.add(P);S.add(B);}
 // relógio e varal de luzes
 {const c=group(7.15,2.72,.06,mesh(new T.CylinderGeometry(.23,.23,.08,12).rotateX(Math.PI/2),'#ff7d52',0,0,0,{ao:0}),mesh(new T.CylinderGeometry(.18,.18,.03,12).rotateX(Math.PI/2),'#ffffff',0,0,.04,{ao:0}),box(-.012,0,.06,.025,.14,.01,'#2b3b5c',{ao:0}),box(0,-.012,.06,.1,.025,.01,'#2b3b5c',{ao:0}));S.add(c);}
 A.bulbs=[];A.garl=new T.Group();S.add(A.garl);{const C=['#ffd45a','#ff7d52','#7fe3a0','#6fd0ff'];let prev=null;for(let i=0;i<=32;i++){const t=i/32,x=.15+t*7.7,y=3.44-Math.sin((t*3%1)*Math.PI)*.2,z=.16;if(prev){const d=new T.Vector3(x-prev.x,y-prev.y,0),L=d.length(),m=mesh(new T.BoxGeometry(L,.02,.02),'#3d5a68',(x+prev.x)/2,(y+prev.y)/2,z,{cast:false,ao:0});m.rotation.z=Math.atan2(d.y,d.x);A.garl.add(m);}prev={x,y};if(i%3===1){const m=new T.Mesh(new T.SphereGeometry(.065,6,4),new T.MeshBasicMaterial({color:C[(i/3|0)%4]}));m.position.set(x,y-.08,z);A.garl.add(m);A.bulbs.push(m);}}}
 // tapete
 {const t=tex(80,64,(g,w,h)=>{g.fillStyle='#fff3d6';g.fillRect(0,0,w,h);g.fillStyle='#ff7d62';g.fillRect(3,3,w-6,h-6);g.fillStyle='#fff3d6';g.fillRect(6,6,w-12,h-12);const c=['#23b5c9','#ffcf4a','#23b5c9','#ff9f7a'];for(let y=9;y<h-9;y++)for(let x=9;x<w-9;x++){const k=Math.floor((y+Math.sin(x*.32)*2.2-6)/6.2);if(k%2===0){g.fillStyle=c[(k/2|0)%4];g.fillRect(x,y,1,1);}}});const m=new T.Mesh(new T.BoxGeometry(4,.05,3.2),tm(t));m.position.set(4.55,.025,4.75);m.receiveShadow=true;S.add(m);for(const s of[-1,1])for(let i=0;i<13;i++)add(box(4.55+s*2.05-.05,0,3.22+i*.25,.12,.03,.09,'#fff3d6',{ao:0,cast:false}));}
 // planta e prancha
 {const p=group(.55,0,.7,cyl(0,0,0,.33,.24,.5,8,'#f0784c'),cyl(0,.46,0,.37,.37,.09,8,'#ff9668'));A.plant=new T.Group();A.plant.position.y=.5;for(let i=0;i<9;i++){const a=i*.7+.3,b=mesh(new T.ConeGeometry(.17,1.05,4),i%2?'#3fae58':'#74cb52',Math.sin(a)*.27,.38,Math.cos(a)*.27,{ao:.35});b.scale.z=.3;b.rotation.set(Math.cos(a)*.62,0,-Math.sin(a)*.62);b.rotation.order='YXZ';A.plant.add(b);}p.add(A.plant);S.add(p);const s=surfboard();s.position.set(7.72,.0,1.75);s.rotation.set(-.12,-1.2,.1,'YXZ');s.scale.setScalar(.95);S.add(s);}
 // quadro branco (marketing)
 {const q=group(7.0,0,.5,box(-.62,.05,0,.06,1.95,.06,'#a9bcc4'),box(.56,.05,0,.06,1.95,.06,'#a9bcc4'),box(-.72,.0,-.18,.24,.07,.5,'#5c7584'),box(.48,.0,-.18,.24,.07,.5,'#5c7584'),box(-.7,.85,.03,1.4,1.08,.07,'#23a9bd',{ao:0}),box(-.63,.92,.09,1.26,.94,.02,'#ffffff',{ao:0}),box(-.5,1.68,.11,.5,.07,.01,'#2b3b5c',{ao:0}),box(-.5,1.52,.11,.34,.05,.01,'#7fb8d8',{ao:0}),box(-.5,1.4,.11,.42,.05,.01,'#7fb8d8',{ao:0}),box(-.3,.83,.08,.6,.05,.1,'#5c7584'));[0,1,2,3].forEach(i=>q.add(box(-.02+i*.14,1.05,.11,.1,.12+i*.13,.012,['#ffcf4a','#ff9f5a','#ff7d52','#4fc78a'][i],{ao:0})));q.rotation.y=-.12;S.add(q);A.white=q;}
 // mesa, computador, luminária
 {const g=new T.Group();const w='#c98a52';g.add(box(3.35,.78,.12,3.15,.1,1.4,'#e2a868',{ao:.1}),box(5.55,0,.2,.88,.78,1.22,w),box(3.42,0,.2,.1,.78,.1,w),box(3.42,0,1.35,.1,.78,.1,w));for(const y of[.1,.44])g.add(box(5.62,y,1.4,.74,.29,.05,'#eab87c',{ao:.1}),box(5.9,y+.12,1.45,.18,.05,.04,'#ffffff'));
  g.add(box(4.2,.9,.24,1.15,.8,.5,'#f3f1e4',{ao:.2}),box(4.32,1.0,.1,.9,.6,.2,'#d9d6c6'),box(4.55,.86,.34,.45,.08,.4,'#d9d6c6'));A.scr=tex(48,32,()=>{});const sc=new T.Mesh(new T.PlaneGeometry(.95,.58),mat({basic:true,vc:false,map:A.scr}));sc.position.set(4.775,1.32,.75);g.add(sc);
  g.add(box(4.25,.88,.95,.95,.06,.32,'#f3f1e4',{ao:.1}));for(let i=0;i<3;i++)g.add(box(4.31,.935,.99+i*.085,.83,.02,.06,'#a9c3c9',{ao:0}));g.add(ball(5.36,.9,1.12,.09,'#ffffff',{a:6,v:4,s:[.8,.6,1.2]}));
  g.add(cyl(3.62,.88,1.1,.1,.09,.2,7,'#ff7d52'),cyl(3.62,1.06,1.1,.08,.08,.02,7,'#6b3b26'),box(3.5,.88,.35,.5,.07,.38,'#23b5c9'),box(3.54,.95,.38,.44,.06,.34,'#ffcf4a'));
  g.add(cyl(6.15,.88,.5,.17,.19,.07,8,'#2b8ea6'),mesh(new T.CylinderGeometry(.025,.025,.75,5),'#2b8ea6',6.08,1.27,.5,{r:[0,0,.18]}),mesh(new T.CylinderGeometry(.025,.025,.42,5),'#2b8ea6',5.85,1.63,.55,{r:[0,0,1.35]}),mesh(new T.CylinderGeometry(.08,.24,.24,8),'#ffcf4a',5.66,1.55,.6,{ao:0}));S.add(g);A.proto=group(6.1,1.12,1.05);A.proto.scale.setScalar(.34);A.proto.visible=false;S.add(A.proto);}
 A.who=group(4.78,0,1.98,chair(),founder());S.add(A.who);A.f=A.who.children[1];
 // impressora e livros
 add(box(2.62,0,.12,.62,.42,.6,'#c98a52'),box(2.65,.42,.15,.56,.26,.5,'#f3f1e4',{b:.06}),box(2.73,.66,.12,.4,.22,.04,'#ffffff',{ao:0}),box(2.75,.48,.63,.36,.03,.14,'#ffffff',{ao:0}),box(2.12,0,.55,.42,.09,.32,'#2f86dc'),box(2.15,.09,.57,.36,.08,.28,'#ffcf4a'));
 // ventilador
 {const g=group(7.4,0,3.75,cyl(0,0,0,.26,.3,.08,8,'#ffffff'),cyl(0,.05,0,.035,.045,1.15,6,'#d9e6ea')),h=new T.Group();h.position.y=1.28;h.rotation.set(-.35,-.95,0,'YXZ');h.add(mesh(new T.CylinderGeometry(.13,.1,.22,7).rotateX(Math.PI/2),'#23b5c9',0,0,-.1),mesh(new T.TorusGeometry(.42,.028,4,14),'#ffffff',0,0,.08,{ao:0}));for(let i=0;i<4;i++){const a=i*Math.PI/4;h.add(mesh(new T.BoxGeometry(.84,.014,.014),'#e8f6f8',0,0,.13,{r:[0,0,a],ao:0}));}A.fan=new T.Group();A.fan.position.z=.07;for(let i=0;i<3;i++){const b=mesh(new T.CircleGeometry(.2,5),'#35c3d6',Math.cos(i*2.094)*.2,Math.sin(i*2.094)*.2,0,{mat:MD,ao:0});b.scale.y=.75;b.rotation.z=i*2.094;A.fan.add(b);}A.fan.add(ball(0,0,.03,.07,'#ffcf4a',{a:6,v:4}));h.add(A.fan);g.add(h);A.fanHead=h;S.add(g);}
 // criado-mudo com cofrinho
 add(box(.1,0,3.72,.78,.6,.72,'#c98a52'),box(.06,.6,3.68,.86,.07,.8,'#e2a868',{ao:0}),box(.86,.3,3.85,.04,.18,.46,'#eab87c'));{const p=group(.48,.9,4.08,ball(0,0,0,.24,'#ff9fb5',{s:[1.25,1,1],ao:.2}),mesh(new T.CylinderGeometry(.09,.1,.1,7).rotateZ(Math.PI/2),'#ff7f9e',.31,.0,0,{ao:0}),box(-.08,.21,-.02,.16,.04,.045,'#a83e5e',{ao:0}));for(const s of[-1,1]){p.add(mesh(new T.ConeGeometry(.07,.13,4),'#ff7f9e',.13,.25,s*.12,{ao:0}),ball(.23,.08,s*.13,.03,'#2b3b5c',{a:5,v:4}));for(const x of[-.14,.14])p.add(cyl(x,-.27,s*.1,.05,.05,.12,5,'#ff7f9e'));}S.add(p);A.pig=p;}
 // cama com colcha de folhas
 {const t=tex(64,64,(g,w,h)=>{g.fillStyle='#2f9fd6';g.fillRect(0,0,w,h);noise(g,w,h,120,['#2a93ca','#3cabe0'],r);const leaf=(x,y,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;for(let i=0;i<5;i++){g.beginPath();g.ellipse(0,-i*2.4+3,4.8-i*.6,1.5,0,0,7);g.fill();}g.fillRect(-.5,-9,1,16);g.restore();};leaf(14,16,.6,'#7fd8e8');leaf(46,12,-.7,'#7fd8e8');leaf(30,44,.2,'#7fd8e8');leaf(56,52,1.2,'#7fd8e8');leaf(6,54,-1.1,'#7fd8e8');const fl=(x,y,c)=>{for(let i=0;i<5;i++){g.fillStyle=c;g.beginPath();g.arc(x+Math.cos(i*1.257)*3.2,y+Math.sin(i*1.257)*3.2,2.7,0,7);g.fill();}g.fillStyle='#ffcf4a';g.fillRect(x-1,y-1,3,3);};fl(32,20,'#ff7d62');fl(12,36,'#fff3d6');fl(50,34,'#ff7d62');fl(20,60,'#fff3d6');});
  add(box(.04,0,4.75,.16,1.15,2.5,'#c98a52'),box(.2,.0,4.8,3.05,.34,2.4,'#c98a52'),box(.22,.34,4.84,3.0,.24,2.32,'#ffffff',{ao:.1}),box(3.2,0,4.75,.16,.72,2.5,'#c98a52'));const q=new T.Mesh(new T.BoxGeometry(2.1,.36,2.48),tm(t));q.position.set(2.14,.48,6);q.castShadow=q.receiveShadow=true;S.add(q);add(box(1.05,.6,4.75,.3,.09,2.5,'#fff3d6',{ao:.1}));for(const[z,c]of[[5.0,'#ffffff'],[6.08,'#ffd98a']])add(box(.3,.56,z,.66,.24,.95,c,{b:.14,ao:.15}));}
 // gato
 {const c='#f0954a',g=group(2.3,.66,5.7,ball(0,.18,0,.34,c,{s:[1.3,.75,.85],ao:.3}),ball(-.2,.12,.16,.15,'#fff3e0',{a:6,v:4}));for(const x of[-.12,.06,.22])g.add(box(x,.41-Math.abs(x)*.16,-.2,.07,.03,.4,'#d9732c',{ao:0}));const h=group(-.42,.28,.12,ball(0,0,0,.22,'#f5a45c',{ao:.1}),mesh(new T.ConeGeometry(.09,.18,4),c,-.02,.22,-.12,{ao:0}),mesh(new T.ConeGeometry(.09,.18,4),c,-.02,.22,.12,{ao:0}),ball(-.16,-.05,.0,.09,'#fff3e0',{a:6,v:4}),ball(-.24,-.03,0,.025,'#e0607a',{a:4,v:3}));g.add(h);A.tail=group(.34,.08,.05);for(let i=0;i<5;i++)A.tail.add(ball(.06+i*.085,0,.02+i*i*.03,.085-.006*i,i===4?'#fff3e0':c,{a:6,v:4}));g.add(A.tail);S.add(g);A.cat=g;}
 // TV de tubo, videogame e pufe
 add(box(7.12,0,5.2,.8,.42,1.7,'#c98a52'),box(7.08,.42,5.16,.88,.06,1.78,'#e2a868',{ao:0}));add(mesh(new T.BoxGeometry(.62,.72,.95),'#6f7f92',7.58,.85,5.75,{ao:.2}),box(7.24,.53,5.32,.06,.64,.86,'#8898aa',{ao:.1}));A.tv=tex(32,24,()=>{});{const t=new T.Mesh(new T.PlaneGeometry(.68,.5),mat({basic:true,vc:false,map:A.tv}));t.rotation.y=-Math.PI/2;t.position.set(7.23,.87,5.72);S.add(t);}
 add(box(7.2,.48,6.4,.42,.12,.4,'#d3d9e2'),mesh(new T.CylinderGeometry(.13,.13,.03,9),'#b4bdca',7.4,.615,6.58),box(6.78,.03,6.0,.2,.06,.28,'#d3d9e2'));add(ball(6.3,.22,6.1,.46,'#8f6fd0',{s:[1.1,.62,1.1],ao:.3}),ball(6.3,.44,6.1,.28,'#a98ae2',{s:[1.1,.4,1.1]}));
 // caixas do estoque, chinelos
 const crate=(x,y,z,s)=>[box(x,y,z,s,s*.72,s*.9,'#dba366'),box(x+s*.42,y+.005,z-.005,s*.16,s*.722,s*.91,'#f5dca6',{ao:0}),box(x+s*.62,y+s*.25,z+s*.9,s*.26,s*.2,.012,'#ffffff',{ao:0})];add(...crate(6.9,0,7.05,.85),...crate(6.2,0,7.3,.6),...crate(7.05,.61,7.15,.55));
 for(const x of[3.75,4.05])add(box(x,0,7.05,.17,.05,.4,'#ffcf4a',{ao:0}),box(x+.02,.05,7.12,.13,.05,.07,'#23b5c9',{ao:0}));
 // quintal
 A.palms=[[9.9,1.4,3.6,.5,1],[12.4,5.6,4.2,-.5,2],[10.4,8.4,3.2,.7,3],[-2.6,-1.2,3.6,-.6,4],[-1.9,7.6,3.3,-.8,5],[13.8,-.2,3.8,.4,6]].map(([x,z,h,l,s])=>{const p=palm(h,l,s);p.position.set(x,-.5,z);p.rotation.y=s;S.add(p);return p;});
 [[9.2,3.7,1,'#ff6f8c'],[9.5,5.1,.8,'#ffd45a'],[11,3.2,1.2,'#ff8f5a'],[9.3,7,1,null],[11.6,7.5,1.1,'#ff6f8c'],[-1.1,.3,.9,'#ff8f5a'],[-1,4.9,.8,'#ff6f8c'],[13,3,1.2,null],[9.2,-.4,1,'#ffd45a']].forEach(([x,z,s,c],i)=>{const b=bush(s,'#63b94c',c,i+3);b.position.set(x,-.45,z);S.add(b);});
 // guarda-sol, cadeira e coqueluche da praia
 {const g=group(-3.5,-.55,5.6,cyl(0,0,0,.05,.05,2.1,6,'#ffffff'));for(let i=0;i<8;i++)g.add(mesh(new T.ConeGeometry(1.25,.55,1,1,true,i*Math.PI/4,Math.PI/4),i%2?'#ffffff':'#ff6f5a',0,2.15,0,{mat:MD,ao:.08}));g.rotation.z=.12;S.add(g);const c=group(-3.1,-.5,6.7,box(-.35,.18,-.6,.7,.07,1.0,'#23b5c9'),mesh(new T.BoxGeometry(.7,.07,.75),'#ffffff',0,.42,-.85,{r:[.8,0,0]}));for(const[x,z]of[[-.3,-.5],[.25,-.5],[-.3,.3],[.25,.3]])c.add(box(x,0,z,.06,.2,.06,'#d8a066'));c.rotation.y=.5;S.add(c);const b=ball(-2.4,-.25,4.7,.26,'#ffffff',{a:8,v:6,ao:0});S.add(b);S.add(ball(-2.4,-.24,4.7,.262,'#ffcf4a',{a:4,v:6,s:[1,1,.55],ao:0}));}
 // barquinho e pedras
 {const b=group(-5.6,-.7,2.6,box(-.5,0,-1,1,.35,2,'#ff7d52',{b:-.18}),box(-.42,.3,-.85,.84,.08,1.7,'#fff3d6'),cyl(0,.35,-.1,.04,.05,1.9,5,'#c98a52'));const s=new T.Shape([new T.Vector2(0,0),new T.Vector2(1.1,0),new T.Vector2(0,1.6)]);const v=mesh(new T.ShapeGeometry(s),'#ffffff',.0,.62,-.05,{mat:MD,ao:0});v.rotation.y=-1.2;b.add(v);S.add(b);A.boat=b;for(const[x,z,q]of[[-5.2,8.6,.7],[-5.8,7.9,.45],[-4.7,-1.6,.6]])add(mesh(new T.DodecahedronGeometry(q,0),'#8ba3a8',x,-.65,z,{ao:.4}));}
 // cercado do jardim
 for(let i=0;i<11;i++)add(box(15.4,-.4,-3+i*1.3,.14,.9,.14,'#ffffff'));add(box(15.44,.0,-3,.06,.12,13.1,'#ffffff'),box(15.44,.28,-3,.06,.12,13.1,'#ffffff'));
 for(let i=0;i<5;i++)add(mesh(new T.CylinderGeometry(.4,.43,.08,7),'#e9d9b4',9.6+i*.95,-.38,6.1+Math.sin(i*1.6)*.35,{cast:false}));
 // marcador: o que dá para clicar
 A.gem=mesh(new T.OctahedronGeometry(.17,0),'#ffd21f',4.82,3.9,.5,{ao:-.25,cast:false,mat:mat({emissive:'#ff9d00',ei:.45})});S.add(A.gem);
 return {S,A,sun};}
export function drawScreens(A,t){let g=A.scr.image.getContext('2d');g.fillStyle='#0f6f9c';g.fillRect(0,0,48,32);g.fillStyle='#17a0bf';g.fillRect(0,18,48,14);g.fillStyle='#fff';g.fillRect(5,4,24,18);g.fillStyle='#23b5c9';g.fillRect(5,4,24,4);for(let i=0;i<5;i++){const h=3+(Math.sin(t*1.5+i)+1)*3+i;g.fillStyle=i===4?'#4fc78a':'#ff9f5a';g.fillRect(8+i*4,21-h|0,3,h|0);}g.fillStyle='#ffcf4a';g.fillRect(33,6,10,8);g.fillStyle='#e8f6f8';g.fillRect(0,28,48,4);g.fillStyle='#4fc78a';g.fillRect(1,28,9,4);A.scr.needsUpdate=true;
 g=A.tv.image.getContext('2d');g.fillStyle='#6fd0ff';g.fillRect(0,0,32,24);g.fillStyle='#2f9fd6';g.fillRect(0,11,32,5);g.fillStyle='#f6dfa6';g.fillRect(0,16,32,8);const o=(t*9|0)%32;g.fillStyle='#4fb548';for(let i=0;i<3;i++)g.fillRect((i*13-o+64)%36-3,8,5,8);g.fillStyle='#ff5d4a';g.fillRect(13,13+((t*4|0)%2),4,5);A.tv.needsUpdate=true;}
