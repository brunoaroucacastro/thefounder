const fs=require('fs'),path=require('path');
const SRC=process.argv[2],OUT=process.argv[3];
const files=fs.readdirSync(SRC).filter(f=>/\.(js|css|html)$/.test(f));
// ---------- paleta nova ----------
const FAM={
 'Azul céu':['#9AD7FF','#41ADFB','#1676B9'],'Verde folha':['#C3D65A','#88A51B','#526B0D'],'Verde limão':['#F2EE83','#DFDC21','#A7A51A'],
 'Amarelo solar':['#FFD477','#F4AB2D','#C87516'],'Terracota':['#F49A70','#DD5D2D','#9F3C20'],'Creme':['#FFF5DF','#F3E3BD','#D2B98C'],
 'Madeira':['#B58A61','#7E5536','#4B3020'],'Turquesa':['#83C4D6','#3983A3','#20566F'],'Verde musgo':['#84917A','#3F4C3A','#263027'],'Areia':['#D7C79A','#AC9965','#75613D'],
 'Azul-noite':['#46516F','#252D49','#151B30'],'Vermelho':['#F29A91','#D6534F','#913735'],'Roxo':['#C9ACDD','#9876B7','#60456F'],
 'Cinza':['#D5D9D8','#929C9D','#505C60'],'Dourado':['#F5D99A','#C99B4B','#805C2D'],'Rosa':['#F5C1C4','#D98596','#934E65'],
 'Verde funcional':['#A5E6B5','#48B875','#267347'],'Roxo funcional':['#C4AEFF','#8969DB','#513A9B'],'Pele clara':['#F6D9BD','#E8B991','#BC8662'],'Pele média':['#DFA77E','#BB805A','#865337'],'Pele escura':['#A96F50','#754630','#492D25']};
const MAIN=['Azul céu','Verde folha','Verde limão','Amarelo solar','Terracota','Creme','Madeira','Turquesa','Verde musgo','Areia'];
const TONE=['claro','principal','escuro'];
const TOK=[];for(const f in FAM)FAM[f].forEach((h,i)=>TOK.push({fam:f,tone:TONE[i],hex:h.toLowerCase(),main:MAIN.includes(f),layer:MAIN.includes(f)?'principal':/funcional/.test(f)?'funcional':/^Pele/.test(f)?'pele':'complementar'}));
// ---------- cor ----------
const norm=h=>{h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return h;};
const s2l=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);};
function lab(h){const r=s2l(parseInt(h.slice(1,3),16)),g=s2l(parseInt(h.slice(3,5),16)),b=s2l(parseInt(h.slice(5,7),16));
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [100*(.2104542553*l+.793617785*m-.0040720468*s),100*(1.9779984951*l-2.428592205*m+.4505937099*s),100*(.0259040371*l+.7827717662*m-.808675766*s)];}
const dE=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
TOK.forEach(t=>t.lab=lab(t.hex));
// ---------- funções por papel ----------
const ROLE={
 ui:{name:'Interface (HUD, telas, celular, botões)',fams:['Azul-noite','Creme','Amarelo solar','Verde funcional','Vermelho','Azul céu','Roxo funcional','Cinza','Turquesa','Madeira','Dourado','Terracota']},
 uicity:{name:'Interface da cidade (diálogos, celular antigo, diário)',fams:['Azul-noite','Creme','Amarelo solar','Verde funcional','Vermelho','Azul céu','Roxo funcional','Cinza','Turquesa','Madeira','Dourado','Terracota']},
 legacy:{name:'CSS antigo (play.css, quase todo sobrescrito)',fams:['Azul-noite','Creme','Amarelo solar','Verde funcional','Vermelho','Azul céu','Roxo funcional','Cinza','Madeira','Areia','Turquesa','Terracota']},
 icons:{name:'Ícones e cenas em pixel das telas (apps, banco)',fams:Object.keys(FAM)},
 room:{name:'Quarto: paredes, chão, móveis e objetos',fams:['Creme','Madeira','Terracota','Areia','Verde folha','Verde musgo','Amarelo solar','Turquesa','Azul céu','Roxo','Rosa','Dourado','Cinza','Azul-noite','Vermelho','Verde limão']},
 tech:{name:'Tecnologia no mundo (computador, telas, celular)',fams:['Azul-noite','Turquesa','Azul céu','Cinza','Verde limão','Verde folha','Amarelo solar','Vermelho']},
 chars:{name:'Personagens e bichos',fams:Object.keys(FAM)},
 sky:{name:'Céu, janela e luz do dia',fams:['Azul céu','Azul-noite','Amarelo solar','Terracota','Creme','Rosa','Roxo','Turquesa']},
 worldui:{name:'Marcadores no mundo (balões, selos, placas)',fams:['Azul-noite','Creme','Amarelo solar','Verde funcional','Vermelho','Azul céu','Roxo funcional','Cinza','Terracota']},
 office:{name:'Escritório e estágio',fams:['Creme','Madeira','Cinza','Azul-noite','Turquesa','Azul céu','Verde folha','Verde musgo','Amarelo solar','Terracota','Areia','Roxo','Vermelho']},
 veg:{name:'Vegetação e flores',fams:['Verde folha','Verde limão','Verde musgo','Terracota','Rosa','Amarelo solar','Roxo','Madeira','Creme']},
 ground:{name:'Chão da cidade: ruas, calçadas, grama, areia',fams:['Areia','Cinza','Creme','Verde limão','Verde folha','Verde musgo','Madeira','Amarelo solar','Turquesa','Azul céu']},
 build:{name:'Construções, telhados e mobiliário urbano',fams:['Creme','Terracota','Madeira','Areia','Cinza','Turquesa','Azul céu','Dourado','Amarelo solar','Verde folha','Azul-noite','Vermelho','Rosa','Roxo','Verde musgo']},
 street:{name:'Rua: carros, postes, semáforos',fams:['Cinza','Azul-noite','Vermelho','Azul céu','Turquesa','Amarelo solar','Creme','Verde folha','Terracota']},
 water:{name:'Água',fams:['Turquesa','Azul céu','Creme','Cinza']},
 light:{name:'Luz, sombras e hora do dia',fams:['Azul-noite','Amarelo solar','Terracota','Creme','Azul céu','Rosa','Roxo','Dourado']},
 mini:{name:'Minijogos da cidade',fams:Object.keys(FAM)},
 products:{name:'Produtos e gadgets',fams:Object.keys(FAM)},
 other:{name:'Outros',fams:Object.keys(FAM)}};
function roleOf(file,fn,ctx){
 if(file==='play.css')return 'legacy';
 if(file.endsWith('.css'))return /#town|tw-/.test(ctx)?'uicity':'ui';
 if(file==='world.js'){
  if(/^(person|paintChar|charSprite|catPx|catHeart|boss)$/.test(fn))return 'chars';
  if(/^(skyAt|windowSky|hourOf|hx)$/.test(fn))return 'sky';
  if(/^(screenPx|gadgetPx|deskPhone|phones|gadget)$/.test(fn))return 'tech';
  if(/^(badge|markers|bubbles|pill|spotsFor|goal)$/.test(fn))return 'worldui';
  if(/^(es|estagio|office|deskModern|floorTiles)/.test(fn))return 'office';
  return 'room';}
 if(file==='town.js'){if(/^(PEOPLE|OUTFITS|MOM)$/.test(fn))return 'chars';if(/^(KEYS)$/.test(fn))return 'light';if(/^(MAN|DECK|WET)$/.test(fn))return 'ground';if(/^(CIPAL)$/.test(fn))return 'build';if(/^(REACH|loop|PRIZES)$/.test(fn))return 'mini';
  if(/^(light|lightPass|glow|shade)$/.test(fn))return 'light';
  if(/^(tree|pine|bush|palm|flowers)$/.test(fn))return 'veg';
  if(/^(tile|groundLayer|ctile|railH|railV|alambrado)$/.test(fn))return 'ground';
  if(/^(person|portrait|paintChar|charSprite|drawPerson|catSprite|drawCat|drawPigeon|pal|npc)$/.test(fn))return 'chars';
  if(/^(drawCar|carroV|semaforo|cityLamp|lampPost|lixeira|pontoOnibus)$/.test(fn))return 'street';
  if(/^(chafariz|salvaVidas)$/.test(fn))return 'water';
  if(/^(pool|claw|volley|prize|mini|shoot|physics|serve|spike|clawItems|carriage|grab|sway|score|results|aim|ball)/i.test(fn))return 'mini';
  if(/^(hud|toast|dialog|ensureDom|contacts|openPhone|closePhone|showDiary|talk|emote|label|emoji|clothes|wardrobe|homeShop|invite|order|showResume|talentOpts)$/.test(fn))return 'uicity';
  if(/^(predio|igreja|shopping|ctelhado|cwin|buildHome|interior|wallWindow|frameOnWall|buildBar|buildGallery|buildStreet|quiosque|banca|coreto|guardaSol|mesaBar|bench|balanco|redeVolei|placa|cobj|cityData|newScene|snack|vn|cicon)$/.test(fn))return 'build';
  return 'other';}
 if(file==='play.js'){if(/^(PC_KEYS)$/.test(fn))return 'tech';if(/^(CARD_ART|CARD_COLOR|COMBO_COLOR|ES_OFFICE|MU_DESK|BK_SCENE|CR_ART|PH_PX|PXPAL|H2P|H2A|PINS)$/.test(fn)||/^(homeScene|pxArt)$/.test(fn))return 'icons';if(/^(personSvg|portrait|ES_BOSS)$/.test(fn))return 'chars';
  if(/PXPAL|PH_PX|BK_SCENE|CR_ART|pxArt|H2P|PH_ICON/.test(ctx))return 'icons';
  return 'ui';}
 if(/gadget|product|progress|core/i.test(file))return 'products';
 return 'other';}
// ---------- varredura ----------
const rows=[];let rgbaCount=0;
for(const f of files){const s=fs.readFileSync(path.join(SRC,f),'utf8');rgbaCount+=(s.match(/rgba?\(/g)||[]).length;
 const fnIdx=[],tbIdx=[];let m;const fr=/function\s+([A-Za-z0-9_$]+)\s*\(/g;while((m=fr.exec(s)))fnIdx.push([m.index,m[1]]);const tr=/(?:const|let)\s+([A-Z][A-Z0-9_]{2,})\s*=/g;while((m=tr.exec(s)))tbIdx.push([m.index,m[1]]);
 const re=/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g;
 while((m=re.exec(s))){const i=m.index;
  // ignora ids/âncoras óbvias: '#' seguido de letras que não são cor só se for 3/6 hex válido -> já filtrado; ignora "#fff" em seletores CSS? (seletor não tem hex)
  let fn='',fi=-1;for(let k=fnIdx.length-1;k>=0;k--)if(fnIdx[k][0]<i){fn=fnIdx[k][1];fi=fnIdx[k][0];break;}for(let k=tbIdx.length-1;k>=0;k--)if(tbIdx[k][0]<i){if(tbIdx[k][0]>fi)fn=tbIdx[k][1];break;}
  const before=s.slice(Math.max(0,i-300),i);
  let ctx='';
  if(f.endsWith('.css')){const ob=before.lastIndexOf('{'),cb=before.lastIndexOf('}');const sel=s.slice(Math.max(0,s.lastIndexOf('}',i-1)+1),s.lastIndexOf('{',i)).trim().slice(-80);const pm=before.match(/([a-z-]+)\s*:[^;{}]*$/);ctx=sel+' { '+(pm?pm[1]:'')+' }';}
  else{const pm=before.match(/([a-zA-Z-]+)\s*:[^;:{}'"]*$/);ctx=(pm?pm[1]:'')+' '+before.slice(-60).replace(/\s+/g,' ');}
  const hex=norm(m[0]);
  rows.push({hex,file:f,fn,role:roleOf(f,fn,before.slice(-400)+ctx),ctx:ctx.slice(-120)});}}
// ---------- agrupamento por papel ----------
const out={roles:{},total:rows.length,unique:new Set(rows.map(r=>r.hex)).size,rgba:rgbaCount,tokens:TOK.map(({fam,tone,hex,main,layer})=>({fam,tone,hex,main,layer}))};
function nearest(hex,fams){const L=lab(hex);let best=null;for(const t of TOK){if(!fams.includes(t.fam))continue;const d0=dE(L,t.lab),d=d0+(t.main?0:(/^Pele/.test(t.fam)?1:3.5));if(!best||d<best.s)best={t,d:d0,s:d};}return best;}
for(const r of Object.keys(ROLE)){
 const rr=rows.filter(x=>x.role===r);if(!rr.length)continue;
 const cnt={};rr.forEach(x=>{(cnt[x.hex]=cnt[x.hex]||{n:0,where:new Set()}).n++;cnt[x.hex].where.add(x.file+(x.fn?':'+x.fn:''));});
 const cols=Object.entries(cnt).sort((a,b)=>b[1].n-a[1].n);
 // 1) cada cor recebe função/material e destino; 2) só junta cores quase iguais quando têm o MESMO material/função
 const UIR=['ui','uicity','legacy','worldui'];const SEM=require('./sem.cjs')(lab,TOK),SEMW=require('./semw.cjs')(lab,TOK);
 const mapOne=hex=>{let nb,why='';if(UIR.includes(r)){const q=SEM(hex);nb={t:q.t,d:dE(lab(hex),q.t.lab)};why=q.why;}else if(['icons','mini','products','other'].includes(r)){nb=nearest(hex,ROLE[r].fams);why='aproximar (sem redesenho)';}else{const q=SEMW(hex,r);nb={t:q.t,d:q.keep?0:dE(lab(hex),q.t.lab)};why=q.why;}return {nb,why};};
 const clusters=[];for(const [hex,v] of cols){const L=lab(hex),m=mapOne(hex),cls=m.why+'|'+m.nb.t.fam;let c=clusters.find(c=>c.cls===cls&&dE(c.L,L)<4);if(c){c.members.push([hex,v.n]);c.n+=v.n;}else clusters.push({hex,L,cls,n:v.n,members:[[hex,v.n]],where:[...v.where].slice(0,4),to:m.nb.t.hex,toName:m.nb.t.fam+' '+m.nb.t.tone,why:m.why,d:Math.round(m.nb.d*10)/10});}
 clusters.forEach(c=>{delete c.L;delete c.cls;});
 const tokensUsed=new Set(clusters.map(c=>c.to));
 out.roles[r]={name:ROLE[r].name,uses:rr.length,unique:cols.length,clusters:clusters.length,tokens:tokensUsed.size,list:clusters};}
fs.writeFileSync(path.join(OUT,'inventario.json'),JSON.stringify(out));
// CSV completo
const csv=['cor,arquivo,funcao_no_codigo,papel,contexto'].concat(rows.map(r=>[r.hex,r.file,r.fn,ROLE[r.role].name,'"'+r.ctx.replace(/"/g,"'")+'"'].join(',')));
fs.writeFileSync(path.join(OUT,'inventario.csv'),csv.join('\n'));
console.log('usos',out.total,'unicas',out.unique,'rgba',out.rgba);
for(const r in out.roles){const o=out.roles[r];console.log(r.padEnd(8),String(o.uses).padStart(5),'usos',String(o.unique).padStart(4),'cores',String(o.clusters).padStart(4),'grupos ->',o.tokens,'tokens');}
