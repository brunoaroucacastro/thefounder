// Etapa 5: personagens, bichos, objetos, ícones e artes (play.js, world.js, town.js).
// 1) contorno dos sprites pelo material: cada pixel de borda usa o tom escuro da família da parte que ele contorna (pele e cabelo: madeira escuro).
// 2) cores por escopo. Ficam de fora: minijogos, céu e luz (etapa 6) e as cores dos atributos (seguras para daltonismo).
const fs=require('fs'),path=require('path');const {apply,edgeTable}=require('./rampa.cjs');
const SRC=process.argv[2];const rd=f=>fs.readFileSync(path.join(SRC,f),'utf8'),wr=(f,s)=>fs.writeFileSync(path.join(SRC,f),s);
const KEEP=new Set(['#e69f00','#56b4e9','#009e73','#f0e442','#0072b2','#d55e00','#cc79a7','#3a86c8']);
function once(s,a,b,n=1){const c=s.split(a).length-1;if(c!==n)throw 'achei '+c+'x (esperava '+n+'): '+a.slice(0,60);return s.split(a).join(b);}
// ---------- contorno por material ----------
const EDGE=JSON.stringify(edgeTable());
const EDGE_FN=" // 1.76 · contorno pelo material: a borda usa o tom escuro da família da cor vizinha (pele e cabelo: madeira escuro)\n const EDGE="+EDGE+",EDGEC=new Map();\n function edgeOf(r,g,b){const key=r<<16|g<<8|b;let e=EDGEC.get(key);if(e)return e;let best=EDGE[0],bd=1e9;for(const t of EDGE){const d=(t[0]-r)**2+(t[1]-g)**2+(t[2]-b)**2;if(d<bd){bd=d;best=t;}}e=rgb(best[3]);EDGEC.set(key,e);return e;}\n";
function smartOutline(s,file){
 if(s.includes('function edgeOf('))return s;
 s=once(s,' function outl(k,col){',EDGE_FN+' function outl(k,col){');
 s=once(s,'s=new Uint8Array(w*h),q=rgb(col);','s=new Uint8Array(w*h),q=col?rgb(col):null;');
 s=once(s,'if((xx>0&&s[i-1])||(xx<w-1&&s[i+1])||(y>0&&s[i-w])||(y<h-1&&s[i+w])){a[i*4]=q[0];a[i*4+1]=q[1];a[i*4+2]=q[2];a[i*4+3]=255;}',
  '{const j=xx>0&&s[i-1]?i-1:xx<w-1&&s[i+1]?i+1:y>0&&s[i-w]?i-w:y<h-1&&s[i+w]?i+w:-1;if(j>=0){const e=q||edgeOf(a[j*4],a[j*4+1],a[j*4+2]);a[i*4]=e[0];a[i*4+1]=e[1];a[i*4+2]=e[2];a[i*4+3]=255;}}');
 s=s.replace(/outl\(k,line\|\|'#[0-9a-f]{6}'\)/,'outl(k,line||null)').replace(/outl\(c2,'#[0-9a-f]{6}'\)/g,'outl(c2,null)');
 if(file==='world.js')s=once(s,"},'#26222f');g.drawImage(k,","});g.drawImage(k,");
 return s;}
// ---------- escopos ----------
const R=(role,names)=>Object.fromEntries(names.map(n=>[n,role]));
const WORLD={...R('chars',['paintChar','phones','colors','boss','ES_K','AREA','HAIR','SKIN','charSprite']),
 ...R('obj',['catPx','catHeart','gadgetPx','office','deskModern','staticLayer','floorTiles','esStatic','estagio','esMark','windowWall','shell','shelfPx','render','memo']),
 ...R('ui',['markers','bubbles','pill','badge'])};
const TOWN={...R('chars',['person','portrait','paintChar','charSprite','catSprite','drawPigeon','PEOPLE','OUTFITS','pal','MOM','drawCat','drawPerson']),
 ...R('obj',['prize','prizePx','prizeSidePx','PRIZES','CIPAL','buildBar','buildHome','wallWindow','placa','buildGallery','memo']),...R('ui',['callMom','update'])};
const PLAY={...R('chars',['PC_KEYS','personSvg','portrait','pxFace','moodFace','ES_BOSS','pcPhoto']),
 ...R('obj',['CARD_ART','BK_SCENE','ES_OFFICE','MU_DESK','homeScene','TUTORIALS','PINS','productIcon','openBoard']),
 ...R('ui',['PXPAL','H2P','PH_PX','ATTR_ICON','BOLT_PX','badgeWall','MU_ARROW','MU_ARROW2','MU_BULB','diceSVG','crGauge','radar','CK_COMPASS','BK_LOGO','trainingTab','teamHtml']),
 ...R('cat',['CARD_COLOR','COMBO_COLOR'])};
// categorias das cartas e combos: uma família diferente para cada uma, para não virarem cores iguais
const CAT={'#e0457b':'#D98596','#3a78d8':'#1676B9','#f08a24':'#F4AB2D','#2f9a6a':'#88A51B','#8a4fd8':'#9876B7','#1fa3a3':'#3983A3','#d9a21b':'#C99B4B','#c2453f':'#DD5D2D','#d65db1':'#934E65','#e0b020':'#DFDC21','#7d8597':'#929C9D','#e86a8f':'#F49A70',
 '#7b3fc8':'#60456F','#2765c4':'#1676B9','#3a86ff':'#41ADFB','#1f8a5a':'#526B0D','#b8352b':'#9F3C20','#c96a0c':'#C87516','#c2306f':'#934E65','#a07d00':'#805C2D'};
// gato: cinza (pelo), barriga creme
const CAT_PET={'#4a4458':'#505C60','#6a6478':'#717C7F','#f2e8d8':'#FFF5DF'};
const report={};
for(const [file,scope] of [['world.js',WORLD],['town.js',TOWN],['play.js',PLAY]]){let s=rd(file);
 if(file!=='play.js')s=smartOutline(s,file);
 // categorias primeiro, com a tabela própria; o resto depois, sem ela (o vermelho da interface continua vermelho)
 const cat={},rest={};for(const k in scope)(scope[k]==='cat'?cat:rest)[k]=scope[k]==='cat'?'obj':scope[k];
 const r1=apply(s,cat,{keep:KEEP,ovr:CAT}),r2=apply(r1.out,rest,{keep:KEEP,ovr:CAT_PET});wr(file,r2.out);report[file]={...r1.log,...r2.log};}
console.log(JSON.stringify(report));
