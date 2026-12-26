// 2.63 · setas 3D que giram sobre os objetos, contorno ao passar o mouse e objeto piscando quando há projeto esperando
import {T,mat,mesh} from './cena.js';
const COR={ouro:'#ffc93f',viva:'#5fe3f5',vaga:'#8fd65a'};
const POS={quarto:{caderno:[3.77,1.36,.5],bench:[4.8,2.02,.6],mural:[4.8,3.66,.3],quadro:[7.1,2.16,.55],cash:[.42,1.5,4.02],livros:[2.37,.62,.67]},
 escritorio:{caderno:[3.8,1.36,.52],bench:[4.8,2.06,.55],mural:[4.97,3.12,.3],quadro:[3.32,3.12,.3],cash:[.4,1.62,1.5],stock:[6.95,1.9,4.95],desk1:[1.7,2,4.6],desk2:[3.8,2,4.6]}};
// onde está cada objeto: caixa [x0,x1,y0,y1,z0,z1] no cômodo
const CX={quarto:{caderno:[3.4,4.15,.86,1.02,.25,.75],bench:[4,5.6,.86,1.85,.2,.62],cash:[-.05,.9,.6,1.4,3.6,4.4],bed:[-.05,3.35,-.05,1.25,4.7,7.25],tv:[7.2,7.85,-.05,1.3,5.3,7],planta:[-.35,1.5,-.05,2.1,-.1,1.6],clock:[6.6,7.2,2.4,3.02,-.1,.2],calendario:[7.15,7.9,2,2.95,-.1,.2],livros:[2.1,2.66,-.02,.3,.45,.9]},
 escritorio:{caderno:[3.4,4.2,.86,1.05,.25,.8],bench:[4,5.6,.82,1.9,.15,.7],cash:[-.05,1.05,-.05,1.4,1,2.1],products:[6.6,8.05,-.05,3.2,-.1,1],nexus:[5.7,6.9,1.8,3.4,-.1,.3],stock:[5.9,8,-.05,1.9,4,6.2],pebolim:[2.9,5.8,-.05,1.5,6,7.7],desk1:[.8,2.7,-.05,1.6,3.4,5.7],desk2:[2.9,4.8,-.05,1.6,3.4,5.7]}};
const HULL={},hull=c=>HULL[c]||(HULL[c]=mat({basic:true,vc:false,color:c,side:T.BackSide})),BR={},brilho=c=>BR[c]||(BR[c]=(()=>{const m=mat({basic:true,vc:false,color:c,transparent:true,opacity:.24,depthWrite:false});m.polygonOffset=true;m.polygonOffsetFactor=m.polygonOffsetUnits=-2;return m;})());
const ps=(a,b)=>{const s=new T.Shape(a.map(p=>new T.Vector2(...p)));return new T.ExtrudeGeometry(s,{depth:b,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,-b/2);};
const FL=[[0,-.24],[.2,0],[.08,0],[.08,.2],[-.08,.2],[-.08,0],[-.2,0]];
let setas=null;const nova=()=>{const g=new T.Group(),m={};for(const k in COR){m[k]=mesh(ps(FL,.1),COR[k],0,0,0,{ao:.35,mat:mat({emissive:COR[k],ei:.38})});m[k].material.emissive.set(COR[k]);m[k].castShadow=false;g.add(m[k]);}g.userData.m=m;return g;};
const bb=new T.Box3(),luz={};
function acha(S,id,alvo,fora){const L=[];if(!alvo)return L;const vale=m=>m.isMesh&&!m.userData.realce&&!m.material.transparent&&m.geometry&&m.visible;
 if(!Array.isArray(alvo)||alvo[0]?.isObject3D){for(const r of[].concat(alvo))r&&r.traverse(m=>vale(m)&&L.push(m));return L;}
 const[a,b,c,d,e,f]=alvo,anda=o=>{if(fora.includes(o)||!o.visible)return;if(vale(o)){bb.setFromObject(o,true);if(bb.min.x>=a&&bb.max.x<=b&&bb.min.y>=c&&bb.max.y<=d&&bb.min.z>=e&&bb.max.z<=f)L.push(o);}o.children.forEach(anda);};anda(S);return L;}
function acende(chave,S,id,cor,alvo,fora){const k=id?S.uuid+id+cor:'';if(luz[chave]?.k===k)return luz[chave];luz[chave]?.l.forEach(m=>m.removeFromParent());const o=luz[chave]={k,l:[]};if(!id)return o;S.updateMatrixWorld(true);
 for(const m of acha(S,id,alvo,fora)){const g=m.geometry;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox,s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),w=m.getWorldScale(new T.Vector3()),u=new T.Mesh(g,brilho(cor));u.userData.realce=1;m.add(u);o.l.push(u);
  if(Math.min(s.x*w.x,s.y*w.y,s.z*w.z)<.004)continue;const h=new T.Mesh(g,hull(cor)),f=['x','y','z'].map(i=>1+.056/(s[i]*w[i]));h.scale.set(...f);h.position.set(c.x*(1-f[0]),c.y*(1-f[1]),c.z*(1-f[2]));h.userData.realce=1;h.castShadow=false;m.add(h);o.l.push(h);}return o;}
// q: {hover, pisca, setas:[ids], vagas:[ids]} · R: objetos soltos do cômodo
export function realca(S,sala,q,t,R){if(!setas)setas=Array.from({length:9},nova);setas.forEach(a=>a.visible=false);const P=POS[sala],C=CX[sala];if(!q||!P){acende('h',S,null);acende('p',S,null);return;}
 const alvo=id=>R[id]||C[id],vivo=!!q.pisca&&!q.parado;acende('h',S,q.hover&&q.hover!==q.pisca&&alvo(q.hover)?q.hover:null,'#ffd866',alvo(q.hover),R.fora);const p=acende('p',S,q.pisca&&alvo(q.pisca)?q.pisca:null,'#5fe3f5',alvo(q.pisca),R.fora);const on=q.hover===q.pisca||!vivo||Math.floor(t*2.4)%2===0;p.l.forEach(m=>m.visible=on);
 let i=0;const poe=(id,tipo)=>{const a=setas[i],u=P[id];if(!a||!u)return;i++;if(a.parent!==S)S.add(a);a.visible=true;for(const k in COR)a.userData.m[k].visible=k===tipo;const z=id===q.pisca||id===q.hover?1.35:1;a.scale.setScalar(z);a.position.set(u[0],u[1]+.12*z+Math.round(Math.sin(t*3+u[0]*2)*3)*.018,u[2]);a.rotation.y=Math.floor(t*12)*Math.PI/18+u[0];};
 for(const id of q.setas||[])poe(id,id===q.pisca?'viva':'ouro');for(const id of q.vagas||[])poe(id,'vaga');}
