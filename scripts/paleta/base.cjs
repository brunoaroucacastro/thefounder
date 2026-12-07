// Sistema de cores do The Founder: fonte única (ver docs/ID-VISUAL.md seção 3)
const FAM={
 'Azul céu':['ceu','#9AD7FF','#41ADFB','#1676B9'],'Verde folha':['folha','#C3D65A','#88A51B','#526B0D'],'Verde limão':['limao','#F2EE83','#DFDC21','#A7A51A'],
 'Amarelo solar':['sol','#FFD477','#F4AB2D','#C87516'],'Terracota':['terracota','#F49A70','#DD5D2D','#9F3C20'],'Creme':['creme','#FFF5DF','#F3E3BD','#D2B98C'],
 'Madeira':['madeira','#B58A61','#7E5536','#4B3020'],'Turquesa':['turquesa','#83C4D6','#3983A3','#20566F'],'Verde musgo':['musgo','#84917A','#3F4C3A','#263027'],'Areia':['areia','#D7C79A','#AC9965','#75613D'],
 'Azul-noite':['noite','#46516F','#252D49','#151B30'],'Vermelho':['vermelho','#F29A91','#D6534F','#913735'],'Roxo':['roxo','#C9ACDD','#9876B7','#60456F'],
 'Cinza':['cinza','#D5D9D8','#929C9D','#505C60'],'Dourado':['dourado','#F5D99A','#C99B4B','#805C2D'],'Rosa':['rosa','#F5C1C4','#D98596','#934E65'],
 'Verde funcional':['verde','#A5E6B5','#48B875','#267347'],'Roxo funcional':['produto','#C4AEFF','#8969DB','#513A9B'],
 'Pele clara':['pele-clara','#F6D9BD','#E8B991','#BC8662'],'Pele média':['pele-media','#DFA77E','#BB805A','#865337'],'Pele escura':['pele-escura','#A96F50','#754630','#492D25']};
const MAIN=['Azul céu','Verde folha','Verde limão','Amarelo solar','Terracota','Creme','Madeira','Turquesa','Verde musgo','Areia'];
const TONE=['claro','principal','escuro'];
const s2l=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);};
function lab(h){h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const r=s2l(parseInt(h.slice(1,3),16)),g=s2l(parseInt(h.slice(3,5),16)),b=s2l(parseInt(h.slice(5,7),16));
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [100*(.2104542553*l+.793617785*m-.0040720468*s),100*(1.9779984951*l-2.428592205*m+.4505937099*s),100*(.0259040371*l+.7827717662*m-.808675766*s)];}
const TOK=[];for(const f in FAM)FAM[f].slice(1).forEach((h,i)=>TOK.push({fam:f,slug:FAM[f][0],tone:TONE[i],n:i+1,hex:h.toLowerCase(),main:MAIN.includes(f),lab:lab(h),v:'--p-'+FAM[f][0]+'-'+(i+1)}));
const cssVars=()=>':root{'+TOK.map(t=>t.v+':'+t.hex.toUpperCase()).join(';')+'}';
module.exports={FAM,TOK,lab,cssVars};
