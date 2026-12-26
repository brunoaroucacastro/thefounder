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

/* ---------- modelos ---------- */
export function headphones(c1='#ffffff',c2='#ff7a3d'){const g=new T.Group();
 g.add(mesh(new T.TorusGeometry(.62,.075,5,12,Math.PI),c1,0,.1,0,{ao:.1}));g.add(mesh(new T.TorusGeometry(.56,.05,4,12,Math.PI*.7),'#20566f',0,.1,0,{ao:0,r:[0,0,Math.PI*.15]}));
 for(const s of [-1,1]){const k=new T.Group();k.position.set(s*.62,-.08,0);k.rotation.z=s*.1;
  k.add(mesh(new T.BoxGeometry(.09,.4,.16),c1,0,.12,0));
  k.add(mesh(new T.CylinderGeometry(.27,.32,.16,10).rotateZ(-s*Math.PI/2),c2,s*.07,-.16,0,{ao:.18}));
  k.add(mesh(new T.CylinderGeometry(.15,.17,.05,8).rotateZ(-s*Math.PI/2),c1,s*.17,-.16,0,{ao:0}));
  k.add(mesh(new T.CylinderGeometry(.27,.22,.14,10).rotateZ(-s*Math.PI/2),'#2b3b5c',-s*.08,-.16,0,{ao:.2}));g.add(k);}
 return g;}
