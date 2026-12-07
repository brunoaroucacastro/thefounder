// Etapa 2: troca as cores da INTERFACE (HUD, telas, celular, painéis) pelo sistema novo.
// Não mexe em cenário, personagens, ícones de pixel nem luz (etapas 3 a 6).
const fs=require('fs'),path=require('path');const {TOK,lab,cssVars}=require('./base.cjs');
const SEM=require('./sem.cjs')(lab,TOK);
const SRC=process.argv[2];const log={};const hit=(k)=>log[k]=(log[k]||0)+1;
const norm=h=>{h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return h;};
function skinLike(hex){const [L,a,b]=lab(norm(hex)),C=Math.hypot(a,b),h=(Math.atan2(b,a)*180/Math.PI+360)%360;return h>40&&h<72&&C>5&&C<14&&L>55&&L<88;}
// trocas aprovadas uma a uma (docs/paleta): valem antes da regra geral
const OVR={'#241d33':'#151B30','#ffffff':'#FFF5DF','#1b1d31':'#151B30','#24273f':'#252D49','#2f3352':'#46516F','#fff7ea':'#FFF5DF','#f6efdc':'#FFF5DF','#eadbc4':'#F3E3BD','#d9c4a3':'#D2B98C','#f2a93b':'#F4AB2D','#c47d1f':'#C87516','#c2453f':'#D6534F','#7ccf9c':'#A5E6B5','#2f8a5f':'#267347','#2f9a6a':'#48B875','#6b4fd8':'#8969DB','#7b5cd6':'#8969DB','#8b8fa6':'#929C9D'};
// cores de categoria dos atributos (paleta segura para daltonismo): ficam para a etapa 5
const KEEP=new Set(['#e69f00','#56b4e9','#009e73','#f0e442','#0072b2','#d55e00','#cc79a7','#3a86c8']);
const byHex=h=>TOK.find(t=>t.hex===h.toLowerCase());
const map=hex=>{const h=norm(hex);return OVR[h]?byHex(OVR[h]):SEM(h).t;};
const toHex=n=>n.toString(16).padStart(2,'0');
// ---------- CSS ----------
function inValue(s,i){const before=s.slice(0,i),ob=before.lastIndexOf('{'),cb=before.lastIndexOf('}');if(ob<cb)return false;const rest=s.slice(i).search(/[{;}]/);return rest>=0&&s[i+rest]!=='{';}
function doCss(file){let s=fs.readFileSync(file,'utf8');
 s=s.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F\w-])/g,(m,_,i)=>{if(!inValue(s,i))return m;if(skinLike(m)){hit('css pele mantida');return m;}if(KEEP.has(norm(m))){hit('categoria mantida');return m;}const t=map(m);hit('css');return 'var('+t.v+')';});
 s=s.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g,(m,r,g,b,a,i)=>{if(!inValue(s,i))return m;const hex='#'+toHex(+r)+toHex(+g)+toHex(+b);if(skinLike(hex))return m;const t=map(hex);hit('css rgba');const H=t.hex;return 'rgba('+parseInt(H.slice(1,3),16)+','+parseInt(H.slice(3,5),16)+','+parseInt(H.slice(5,7),16)+(a?a.replace(/\s/g,''):',1')+')';});
 return s;}
// ---------- play.js: só funções de interface, nunca pixel art ----------
const NOT_UI=/^(PC_KEYS|CARD_ART|CARD_COLOR|COMBO_COLOR|ES_OFFICE|MU_DESK|BK_SCENE|CR_ART|PH_PX|PXPAL|H2P|H2A|PINS|homeScene|pxArt|personSvg|portrait|ES_BOSS|pxFace|moodFace|ATTR_ICON|BOLT_PX|productIcon|gadgetArt|MU_ARROW|MU_ARROW2|badgeWall|PH_ICONSVG|ES_AX|COL)$/;
function doJs(file){const s=fs.readFileSync(file,'utf8');const fnIdx=[],tbIdx=[];let m;const fr=/function\s+([A-Za-z0-9_$]+)\s*\(/g;while((m=fr.exec(s)))fnIdx.push([m.index,m[1]]);const tr=/(?:const|let)\s+([A-Z][A-Z0-9_]{2,})\s*=/g;while((m=tr.exec(s)))tbIdx.push([m.index,m[1]]);
 return s.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F\w-])/g,(hx,_,i)=>{let fn='',fi=-1;for(let k=fnIdx.length-1;k>=0;k--)if(fnIdx[k][0]<i){fn=fnIdx[k][1];fi=fnIdx[k][0];break;}for(let k=tbIdx.length-1;k>=0;k--)if(tbIdx[k][0]<i){if(tbIdx[k][0]>fi)fn=tbIdx[k][1];break;}
  if(NOT_UI.test(fn)){hit('js pixel/ícone mantido');return hx;}
  const ctx=s.slice(Math.max(0,i-90),i);if(/fill=["']?$|<rect[^>]*$|F\([^)]*$|t(?:Face|Piece)\([^)]*$|fillRect|pxArt|\bpal\b/.test(ctx)){hit('js desenho mantido');return hx;}
  if(skinLike(hx)){hit('js pele mantida');return hx;}if(KEEP.has(norm(hx))){hit('categoria mantida');return hx;}
  const t=map(hx);hit('js');const out=t.hex.toUpperCase();return hx===hx.toLowerCase()?out.toLowerCase():out;});}
const theme=path.join(SRC,'theme.css'),play=path.join(SRC,'play.css'),pj=path.join(SRC,'play.js');
let th=doCss(theme);const VARS='/* ===== Sistema de cores (docs/ID-VISUAL.md seção 3): fonte única ===== */\n'+cssVars()+'\n';
if(!th.startsWith('/* ===== Sistema de cores'))th=VARS+th;else th=VARS+th.slice(th.indexOf('\n',th.indexOf(':root{'))+1);
fs.writeFileSync(theme,th);fs.writeFileSync(play,doCss(play));fs.writeFileSync(pj,doJs(pj));
console.log(log);
