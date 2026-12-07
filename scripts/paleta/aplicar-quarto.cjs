// Etapa 3: o quarto com o sistema de cores, por material (docs/ID-VISUAL.md 3.1 a 3.5).
// Só funções do quarto. Escritório, estágio, personagens, gato, produtos e a luz do dia ficam para as próximas etapas.
const fs=require('fs');const {TOK,lab}=require('./base.cjs');const SEM=require('./sem.cjs')(lab,TOK);
const file=process.argv[2];let s=fs.readFileSync(file,'utf8');const log=[];
const MEIO='#996F4B'; // meio-tom da madeira (entre claro e principal) para móveis grandes
const ROOM={
 // parede, rodapé e estrutura
 '#d2bea2':'#D2B98C','#6e8c7c':'#84917A','#5a7a6a':'#3F4C3A','#3a2f4a':'#252D49','#4b5f52':'#3F4C3A',
 // cortina (tecido terracota) e varão
 '#c4614f':'#DD5D2D','#8e3f36':'#9F3C20','#5a4636':'#4B3020',
 // relógio
 '#7d6a55':'#7E5536','#fffaf0':'#FFF5DF','#2d2a4a':'#252D49',
 // cortiça é madeira
 '#8a5a3a':'#7E5536','#d9a46a':'#B58A61','#c38a50':MEIO,
 // papéis e alfinetes (decoração: terracota, não vermelho)
 '#fff1b8':'#FFD477','#c9b26a':'#AC9965','#e46d6d':'#DD5D2D','#ffa3a3':'#F49A70','#1f4e86':'#1676B9','#3d6fa8':'#41ADFB','#cc79a7':'#D98596','#4fbf8a':'#88A51B',
 '#ffc285':'#F49A70','#ffe27a':'#FFD477','#8fd4ff':'#9AD7FF','#ff9fb2':'#F5C1C4','#00000033':'#151B3033',
 // móveis de madeira
 '#8a5d3e':'#7E5536','#c98f5a':MEIO,'#b47d4c':'#7E5536','#9c6a45':MEIO,'#b07a46':'#B58A61','#e8d3a6':'#D2B98C',
 // livros e tapete
 '#6c8fd1':'#1676B9','#f2c14e':'#F4AB2D','#6b3d55':'#60456F','#8c5170':'#934E65','#d98f5c':'#F49A70','#e7c27a':'#FFD477',
 // vaso e mesa
 '#c0674e':'#DD5D2D','#e8e2d6':'#D5D9D8','#cfc7b7':'#929C9D','#2a2838':'#252D49','#f3ead6':'#FFF5DF','#1d1b29':'#151B30','#8a8490':'#929C9D','#f2a93b':'#F4AB2D','#a8661c':'#C87516',
 // cofrinho
 '#f3a6b8':'#F5C1C4','#b5677c':'#D98596','#3a2030':'#4B3020',
 // cama
 '#f6efe2':'#FFF5DF','#4f8d9d':'#3983A3','#62a6b5':'#83C4D6','#e9e1d2':'#F3E3BD','#58a0b0':'#3983A3','#f3dfe6':'#F5C1C4',
 // porta e impressora
 '#e2c26a':'#C99B4B','#e8e4dc':'#D5D9D8','#d4cfc4':'#929C9D','#37b44a':'#48B875','#3b3f4a':'#252D49',
 // janela (moldura e peitoril), varal de luzes
 '#efe1c6':'#F3E3BD','#d8c9ad':'#D2B98C','#3a2f2a':'#4B3020','#ffd66b':'#FFD477','#ff8f6b':'#F49A70','#9be38b':'#C3D65A','#7fd0ff':'#9AD7FF',
 // plantas (verde folha), caixas (papelão é areia), cadeira, telefone
 '#3f8f5a':'#526B0D','#4fa868':'#88A51B','#5fbf74':'#C3D65A','#c99a63':'#AC9965','#d9ad75':'#D7C79A','#fff7ea':'#FFF5DF','#3a3650':'#505C60','#4a4766':'#46516F','#2e3a52':'#252D49','#1d1b26':'#151B30','#ffffff':'#FFF5DF'};
function body(name){const i=s.indexOf('function '+name+'(');if(i<0)throw 'sem '+name;const r=/\n ?function [A-Za-z0-9_]+\(|\n \/\* -{5}/g;r.lastIndex=i+10;const m=r.exec(s);return [i,m?m.index:s.length];}
function swap(name,map,only){const [a,b]=body(name);let t=s.slice(a,b),n=0;
 t=t.replace(/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b/g,h=>{const k=h.toLowerCase();let v=map?map[k]:null;if(!v&&!map&&h.length===7)v=SEM(k).t.hex.toUpperCase();if(!v||(only&&!only.includes(k)))return h;n++;return v;});
 s=s.slice(0,a)+t+s.slice(b);log.push(name+': '+n);}
function once(a,b){const c=s.split(a).length-1;if(c!==1)throw 'achei '+c+'x: '+a;s=s.replace(a,()=>b);}
// estante de produtos: frente principal, tampo meio-tom; linhas da prateleira no escuro da madeira
once("'#7a5238',{top:'#8a5d3e'}","'#7E5536',{top:'"+MEIO+"'}");
once("dk(s.office?'#e9ecef':'#7a5238',.3)","(s.office?dk('#e9ecef',.3):'#4B3020')");
// piso: tábuas no principal da madeira, uma em três um quarto de tom mais clara (#8C6241), junta no escuro
once("const tone=((j*3+n)%3)===0?'#ab7a4e':((j*3+n)%3)===1?'#b9875a':'#b28152';F(g,AX+x,y,len,3,tone);F(g,AX+x,y,len,1,'#c7966a');F(g,AX+x,y+3,len,1,'#8a5e3c');F(g,AX+x+len-1,y,1,3,'#8a5e3c');",
 "const tone=((j*3+n)%3)===1?'#8C6241':'#7E5536';F(g,AX+x,y,len,3,tone);F(g,AX+x,y+3,len,1,'#4B3020');F(g,AX+x+len-1,y,1,3,'#4B3020');");
// sombra da parede no chão: azul-noite, não roxo-preto
s=s.replace(/rgba\(30,18,40,/g,'rgba(21,27,48,');
// caixa em 3/4 com contorno pelo material: cores do sistema usam o próprio tom claro no tampo e o tom escuro na borda
once(" function B(g,x,y,z,w,d,h,col,o={}){const [x0,top]=A(x,y,z+h),x1=x0+w*16,mid=A(x,y+d,z+h)[1],bot=A(x,y+d,z)[1],tp=o.top||lit(col,.18),fr=o.front||col;\n  F(g,x0,top,x1-x0,mid-top,tp);F(g,x0,mid,x1-x0,bot-mid,fr);\n  if(o.edge!==false){",
 " // 1.74 · rampa por material: [tampo, contorno]. Cor fora da tabela segue o jeito antigo até a etapa da luz.\n const RAMP={'#996F4B':['#B58A61','#4B3020'],'#7E5536':['#996F4B','#4B3020'],'#AC9965':['#D7C79A','#75613D'],'#3983A3':['#83C4D6','#20566F'],'#FFF5DF':['#FFF5DF','#D2B98C'],'#F5C1C4':['#F5C1C4','#D98596'],'#FFD477':['#FFD477','#C87516'],'#D5D9D8':['#D5D9D8','#505C60'],'#DD5D2D':['#F49A70','#9F3C20'],'#F4AB2D':['#FFD477','#C87516'],'#1676B9':['#41ADFB','#20566F']};\n function B(g,x,y,z,w,d,h,col,o={}){const R=RAMP[String(col).toUpperCase()],[x0,top]=A(x,y,z+h),x1=x0+w*16,mid=A(x,y+d,z+h)[1],bot=A(x,y+d,z)[1],tp=o.top||(R?R[0]:lit(col,.18)),fr=o.front||col;\n  F(g,x0,top,x1-x0,mid-top,tp);F(g,x0,mid,x1-x0,bot-mid,fr);\n  if(o.edge!==false&&R){const e=R[1];F(g,x0,bot-1,x1-x0,1,e);F(g,x0,top,1,bot-top,e);F(g,x1-1,top,1,bot-top,e);F(g,x0,top,x1-x0,1,e);}\n  else if(o.edge!==false){");
for(const f of ['bedroom','floorWood','plantPot','crate','garlandPx','curtainPx','deskPhone','chairBack'])swap(f,ROOM);
// shell é dividido com o escritório: só o rodapé do quarto
swap('shell',ROOM,['#4b5f52']);
// janela: moldura e peitoril só no quarto (a versão do escritório usa outras cores)
swap('windowWall',ROOM,['#efe1c6','#d8c9ad']);swap('windowSky',ROOM,['#ffffff']);
// render: cadeira, celular na mão e o zzz do sono; moldura da janela do quarto
swap('render',ROOM,['#4a4766','#1d1b26','#fffaf0','#efe1c6']);
// monitor do quarto é uma tela de interface em miniatura: mapeamento da interface
swap('screenPx',null);
// livros na prateleira vazia
swap('shelfPx',ROOM,['#e46d6d','#6c8fd1','#f2c14e','#4fbf8a']);
fs.writeFileSync(file,s);console.log(log.join(' · '));
