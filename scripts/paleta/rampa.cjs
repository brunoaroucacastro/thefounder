// Mapeamento por material com degraus de luminosidade (usado na cidade, personagens, objetos e ícones).
// A cor vai para a família do material; a luminosidade original fica em degraus de um quarto entre os tons da família.
const {TOK,lab}=require('./base.cjs');const SEMW=require('./semw.cjs')(lab,TOK),SEM=require('./sem.cjs')(lab,TOK);
const norm=h=>{h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return h;};
const toRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const mixH=(a,b,t)=>{const A=toRgb(a),B=toRgb(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t));};
const pickFam=(fam,L)=>{const c=TOK.filter(t=>t.fam===fam);let b=c[0];for(const t of c)if(Math.abs(t.lab[0]-L)<Math.abs(b.lab[0]-L))b=t;return b;};
// trocas aprovadas da interface (etapa 2)
const UI_OVR={'#241d33':'#151B30','#ffffff':'#FFF5DF','#1b1d31':'#151B30','#24273f':'#252D49','#2f3352':'#46516F','#fff7ea':'#FFF5DF','#f6efdc':'#FFF5DF','#eadbc4':'#F3E3BD','#d9c4a3':'#D2B98C','#f2a93b':'#F4AB2D','#c47d1f':'#C87516','#c2453f':'#D6534F','#7ccf9c':'#A5E6B5','#2f8a5f':'#267347','#2f9a6a':'#48B875','#6b4fd8':'#8969DB','#7b5cd6':'#8969DB','#8b8fa6':'#929C9D'};
function ramp(hex,role,ovr){const h=norm(hex);if(ovr&&ovr[h])return ovr[h];
 if(role==='ui')return UI_OVR[h]||SEM(h).t.hex.toUpperCase();
 const [L0,a0,b0]=lab(h),C0=Math.hypot(a0,b0),hu=(Math.atan2(b0,a0)*180/Math.PI+360)%360;
 let r;if(role!=='chars'&&C0<6&&hu>180&&hu<320&&L0>=33&&L0<=72)r={t:pickFam('Cinza',L0)};
 else if(role!=='chars'&&hu>=200&&hu<280&&C0>=5&&C0<=12&&L0>=40&&L0<=80)r={t:pickFam('Turquesa',L0)};else r=SEMW(h,role);
 if(r.keep)return hex;const T=r.t;if(!TOK.includes(T))return T.hex.toUpperCase();
 const fam=TOK.filter(t=>t.fam===T.fam);const LT=T.lab[0];const i=fam.indexOf(T),nb=L0>LT?fam[i-1]:fam[i+1];
 if(!nb||Math.abs(L0-LT)<4)return T.hex.toUpperCase();const k=Math.min(.5,Math.abs(L0-LT)/Math.abs(nb.lab[0]-LT)),q=Math.round(k*4)/4;return q?mixH(T.hex,nb.hex,q):T.hex.toUpperCase();}
// tabela para o contorno por material no jogo: [r,g,b, contorno]
function edgeTable(){return TOK.map(t=>{const e=/^Pele/.test(t.fam)?'#4B3020':(t.tone==='escuro'?mixH(t.hex,'#151B30',.5):TOK.find(x=>x.fam===t.fam&&x.tone==='escuro').hex);return [...toRgb(t.hex),e.toUpperCase()];});}
// troca as cores de um arquivo por escopo (função ou tabela em maiúsculas)
function apply(s,scopeRole,{keep=new Set(),ovr={}}={}){const fn=[],tb=[];let m;const fr=/function\s+([A-Za-z0-9_$]+)\s*\(/g;while((m=fr.exec(s)))fn.push([m.index,m[1]]);const tr=/(?:const|let)\s+([A-Z][A-Z0-9_]{2,})\s*=/g;while((m=tr.exec(s)))tb.push([m.index,m[1]]);
 const log={};const out=s.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F\w-])/g,(hx,_,i)=>{let f='',fi=-1;for(let k=fn.length-1;k>=0;k--)if(fn[k][0]<i){f=fn[k][1];fi=fn[k][0];break;}for(let k=tb.length-1;k>=0;k--)if(tb[k][0]<i){if(tb[k][0]>fi)f=tb[k][1];break;}
  const role=scopeRole[f];if(!role)return hx;if(hx.length===7&&hx===hx.toUpperCase()&&/[A-F]/.test(hx)&&TOK.some(t=>t.hex===hx.toLowerCase()))return hx;
  if(keep.has(norm(hx))){log.mantida=(log.mantida||0)+1;return hx;}const v=ramp(hx,role,ovr);log[role]=(log[role]||0)+1;return v;});return {out,log};}
module.exports={ramp,apply,edgeTable,norm};
