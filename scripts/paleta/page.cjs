const fs=require('fs'),path=require('path');const D=process.argv[2];const o=JSON.parse(fs.readFileSync(path.join(D,'inventario.json'),'utf8'));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const sw=(h,big)=>'<i class="sw'+(big?' big':'')+'" style="background:'+h+'" title="'+h+'"></i>';
const fams={};o.tokens.forEach(t=>(fams[t.fam]=fams[t.fam]||[]).push(t));
const famRow=f=>'<div class="fam"><b>'+esc(f)+'</b><div>'+fams[f].map(t=>'<span>'+sw(t.hex,1)+'<small>'+t.tone+'<br>'+t.hex.toUpperCase()+'</small></span>').join('')+'</div></div>';
const MAIN=['Azul céu','Verde folha','Verde limão','Amarelo solar','Terracota','Creme','Madeira','Turquesa','Verde musgo','Areia'];
const COMP=['Azul-noite','Vermelho','Roxo','Cinza','Dourado','Rosa'],FUNC=['Verde funcional','Roxo funcional'],SKIN=['Pele clara','Pele média','Pele escura'];
const KEY=[
 ['#241d33','#151b30','Tinta: contorno de interface e texto forte','694 usos. Vira azul-noite escuro. Texto em papel usa azul-noite principal #252D49.'],
 ['#ffffff','#fff5df','Branco puro','631 usos. Vira creme claro (nada de branco puro).'],
 ['#24273f','#252d49','Fundo da HUD, celular e painéis','Azul-noite fica, só ajustado: #1b1d31 → #151B30, #24273f → #252D49, #2f3352 → #46516F.'],
 ['#fff7ea','#fff5df','Papel e cartões','#fff7ea/#f6efdc → creme claro; linhas #eadbc4 → creme principal; #d9c4a3 → creme escuro.'],
 ['#f2a93b','#f4ab2d','Amarelo de ação (botão principal)','Quase igual. Sombra #c47d1f → #C87516.'],
 ['#c2453f','#d6534f','Vermelho de erro e prejuízo','Continua vermelho. Terracota é identidade, vermelho é significado.'],
 ['#7ccf9c','#a5e6b5','Verde de dinheiro e sucesso','Família funcional própria: #A5E6B5 · #48B875 · #267347. Verde folha fica para vegetação.'],
 ['#6b4fd8','#8969db','Roxo de produto e P&D','Família funcional própria, viva: #C4AEFF · #8969DB · #513A9B. O roxo complementar suave fica para tecidos e decoração.'],
 ['#8b8fa6','#929c9d','Cinza apagado (texto secundário)','Fica mais neutro, menos arroxeado.'],
 ['#c98f5a','#b58a61','Madeira do quarto','#c98f5a → madeira claro, #8a5d3e → madeira principal, #5a3a28 → madeira escuro.'],
 ['#edbd97','#e8b991','Pele dos bonecos','Vai para a biblioteca de peles. Peles que fogem muito dos 9 tons ficam como variação extra.']];
const keyHtml=KEY.map(k=>'<div class="key">'+sw(k[0],1)+'<em>→</em>'+sw(k[1],1)+'<div><b>'+esc(k[2])+'</b><span>'+esc(k[0])+' → '+esc(k[1].toUpperCase())+'</span><p>'+esc(k[3])+'</p></div></div>').join('');
const ORDER=['ui','uicity','worldui','icons','room','office','tech','sky','light','chars','build','ground','veg','street','water','mini','products','legacy','other'];
const roleHtml=ORDER.filter(r=>o.roles[r]).map(r=>{const R=o.roles[r];const top=R.list.slice(0,24);
 return '<section class="role"><h3>'+esc(R.name)+'</h3><p class="meta">'+R.uses.toLocaleString('pt-BR')+' usos · '+R.unique+' cores hoje · '+R.clusters+' grupos (mesmo material e quase iguais) → <b>'+R.tokens+' cores do sistema</b></p><div class="grid">'+
 top.map(c=>'<div class="row">'+sw(c.hex)+'<em>→</em>'+sw(c.to)+'<div><b>'+c.hex+' → '+c.to.toUpperCase()+'</b><span>'+esc(c.toName)+(c.why?' · '+esc(c.why):'')+'</span><small>'+c.n+' usos'+(c.members.length>1?' · '+c.members.length+' variações juntas':'')+' · '+esc(c.where.slice(0,2).join(', '))+'</small></div></div>').join('')+'</div>'+(R.list.length>24?'<p class="more">+ '+(R.list.length-24)+' grupos menores no inventario.csv</p>':'')+'</section>';}).join('');
const all=new Set();for(const r in o.roles)o.roles[r].list.forEach(c=>{if(!/variação/.test(c.toName))all.add(c.to);});
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Founder · Sistema de cores</title>
<link rel="stylesheet" href="../../src/first-loop/pixel-font.css">
<style>@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@600;800&display=swap");
*{box-sizing:border-box;margin:0}body{background:#151B30;color:#FFF5DF;font:600 14px/1.45 Nunito,system-ui,sans-serif;padding:32px}
h1,h2,h3,b,.n{font-family:Oficina,monospace;font-weight:400;letter-spacing:.5px}
h1{font-size:30px}h2{font-size:20px;margin:36px 0 14px;color:#F4AB2D}h3{font-size:16px}
.wrap{max-width:1360px;margin:0 auto}.lead{color:#D5D9D8;max-width:940px;margin:10px 0 0}
.stats{display:flex;gap:16px;margin:22px 0}.stat{background:#252D49;padding:14px 18px;box-shadow:0 0 0 3px #46516F,5px 5px 0 rgba(21,27,48,.6)}.stat .n{display:block;font-size:30px;color:#FFD477}.stat small{color:#D5D9D8}
.layers{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.card{background:#252D49;padding:16px;box-shadow:0 0 0 3px #46516F,5px 5px 0 rgba(21,27,48,.6)}.card>p{color:#D5D9D8;margin:4px 0 12px;font-size:13px}.card+.card{margin-top:18px}
.fam{display:flex;gap:12px;align-items:center;margin:8px 0}.fam>b{width:130px;font-size:12px;flex:none}.fam>div{display:flex;gap:10px}.fam span{display:flex;gap:6px;align-items:center}.fam small{font-size:10px;color:#D5D9D8;line-height:1.2}
.sw{display:inline-block;width:22px;height:22px;flex:none;box-shadow:0 0 0 2px #151B30,0 0 0 4px #46516F}.sw.big{width:34px;height:34px}
.func{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center}.func b{font-size:12px}.func span{font-size:12px;color:#D5D9D8}
.keys{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.key{display:flex;gap:10px;align-items:center;background:#252D49;padding:12px;box-shadow:0 0 0 3px #46516F}.key em,.row em{font-style:normal;color:#929C9D}.key b{display:block;font-size:13px}.key span{font-size:11px;color:#FFD477}.key p{font-size:12px;color:#D5D9D8;margin-top:3px}
.role{background:#252D49;padding:16px;margin:14px 0;box-shadow:0 0 0 3px #46516F}.meta{color:#D5D9D8;margin:4px 0 12px}.meta b{color:#FFD477;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 16px}.row{display:flex;gap:8px;align-items:center}.row b{display:block;font-size:11px}.row span{display:block;font-size:11px;color:#A5E6B5}.row small{display:block;font-size:10px;color:#929C9D}.more{color:#929C9D;font-size:12px;margin-top:10px}
ul.ok{margin:6px 0 0 18px}ul.ok li{margin:6px 0}ul.ok b{font-size:12px;color:#A5E6B5}
.light{display:grid;grid-template-columns:150px repeat(4,1fr);gap:12px;align-items:center}.light .h{font-family:Oficina,monospace;font-size:12px;color:#FFD477;text-align:center}.light .lbl b{display:block;font-size:13px}.light .lbl small{color:#D5D9D8;font-size:11px}
.light canvas{width:100%;image-rendering:pixelated;box-shadow:0 0 0 3px #46516F}
ol.steps{margin:8px 0 0 20px}ol.steps li{margin:8px 0}ol.steps b{font-size:13px;color:#FFD477}
</style></head><body><div class="wrap">
<h1>THE FOUNDER · SISTEMA DE CORES</h1>
<p class="lead">Inventário de todas as cores escritas no código do jogo, agrupadas pela função e pelo material, com a proposta de para onde cada uma vai. Atualizado com as decisões de 07/12. Nada foi trocado no jogo ainda.</p>
<div class="stats"><div class="stat"><span class="n">${o.total.toLocaleString('pt-BR')}</span><small>lugares com cor escrita</small></div><div class="stat"><span class="n">${o.unique.toLocaleString('pt-BR')}</span><small>cores diferentes hoje</small></div><div class="stat"><span class="n">${all.size}</span><small>cores do sistema na proposta</small></div><div class="stat"><span class="n">${o.rgba}</span><small>cores com transparência (luz e sombra), viram as camadas de luz</small></div></div>

<h2>1 · O SISTEMA EM 4 CAMADAS</h2>
<div class="layers">
<div class="card"><h3>PALETA PRINCIPAL · 30 CORES</h3><p>A identidade do universo. Regra dominante, não prisão.</p>${MAIN.map(famRow).join('')}</div>
<div><div class="card"><h3>COMPLEMENTARES</h3><p>Quando a principal não representa bem: interface escura, erro, tecidos, metal, ouro.</p>${COMP.map(famRow).join('')}</div>
<div class="card"><h3>PELES · BASE, NÃO LIMITE</h3><p>Nove tons de partida. Um personagem pode ganhar um tom extra quando precisar. Cabelo usa madeira, terracota e dourado.</p>${SKIN.map(famRow).join('')}</div></div>
<div class="card"><h3>FUNCIONAIS</h3><p>Cores com significado. Separadas das cores da natureza: o verde do dinheiro não é o verde da árvore.</p>${FUNC.map(famRow).join('')}<div class="func" style="margin-top:12px">
${sw('#D6534F',1)}<b>VERMELHO · ERRO, PREJUÍZO, PERIGO</b>${sw('#F4AB2D',1)}<b>AMARELO SOLAR · ATENÇÃO E AÇÃO</b>${sw('#48B875',1)}<b>VERDE FUNCIONAL · SUCESSO, DINHEIRO, CONFIRMAÇÃO</b>${sw('#41ADFB',1)}<b>AZUL CÉU · INFORMAÇÃO</b>${sw('#8969DB',1)}<b>ROXO FUNCIONAL · PRODUTO E CATEGORIAS ESPECIAIS</b></div></div>
<div class="card"><h3>CONTORNOS POR MATERIAL</h3><p>Nunca preto. O contorno separa e dá profundidade; não é obrigatório em cada pixel. Em área iluminada, contorno seletivo ou nenhum.</p><div class="func">
${sw('#4B3020',1)}<div><b>MADEIRA ESCURO</b> <span>madeira, coisas quentes e a base dos personagens (pele e cabelo)</span></div>
${sw('#263027',1)}<div><b>MUSGO ESCURO</b> <span>vegetação</span></div>
${sw('#151B30',1)}<div><b>AZUL-NOITE ESCURO</b> <span>interface e tecnologia</span></div>
${sw('#75613D',1)}<div><b>AREIA ESCURO</b> <span>pedra quente, terra e caminhos</span></div>
${sw('#505C60',1)}<div><b>CINZA ESCURO</b> <span>pedra fria, metal, óculos</span></div></div>
<p style="margin-top:12px">Personagens: cada parte segue o próprio material. Pele e cabelo em madeira escuro; roupa no tom escuro do próprio tecido quando ele separa melhor (jeans em azul-noite, camiseta vermelha em vermelho escuro); metal em cinza escuro.</p></div>
</div>

<h2>2 · AS TROCAS QUE MAIS MUDAM A CARA DO JOGO</h2><div class="keys">${keyHtml}</div>

<h2>3 · ILUMINAÇÃO · PROPOSTA PARA VALIDAR</h2>
<div class="card"><h3>COMO É HOJE</h3><ul class="ok">
<li>As sombras e brilhos dos objetos são feitos misturando cada cor com um roxo quase preto (#1d1530) ou um bege (#fff4dc). Isso cria cores novas fora de qualquer paleta.</li>
<li>A noite é um véu azul-escuro por cima do cenário inteiro (até 64% na rua e 42% dentro de casa), com furos onde há lâmpadas.</li>
<li>O fim de tarde é um filtro laranja multiplicado sobre tudo. É o "filtro de cor no cenário inteiro" que você não quer.</li></ul></div>
<div class="card"><h3>COMO PROPONHO · 5 CAMADAS</h3><ol class="steps">
<li><b>Forma (sempre igual).</b> Cada material tem claro, principal e escuro: topo iluminado, face, sombra própria. As sombras e brilhos andam nesse degrau da família, em vez de misturar com preto ou branco.</li>
<li><b>Sombra projetada.</b> Desenhada no chão com o tom escuro do material do chão (madeira escuro no piso, musgo escuro na grama, areia escuro na calçada). Ela cresce e se alonga no fim da tarde.</li>
<li><b>Hora do dia muda os tons, não aplica filtro.</b> Dia: topos no claro. Tarde: topos puxam para o amarelo solar claro e o céu vai para terracota e rosa. Noite: topos perdem o claro, faces descem para o escuro e o céu vira azul-noite. A troca acontece em degraus, a cada 15 minutos de jogo.</li>
<li><b>Sombra fria à noite, não véu.</b> Longe da luz, cada material desce um degrau e puxa um pouco para o azul-noite, como se faz em pixel art. Por cima, só um véu leve de 15%, para dar unidade. Hoje o véu chega a 64%.</li>
<li><b>Luz artificial.</b> Abajur, poste, janela e tela iluminam em 3 anéis em degrau. Dentro do anel, os materiais voltam aos tons de dia e esquentam com amarelo solar claro. Telas emitem azul céu claro. Dentro de casa a luz artificial manda mais.</li></ol></div>
<div class="card"><h3>A MESMA CENA NOS DOIS JEITOS</h3><p>Parede creme, janela, piso e caixa de madeira, vaso de terracota com planta, abajur na parede. Em cima, o jeito de hoje (filtro por cima de tudo). Embaixo, a proposta (camadas).</p>
<div class="light"><span></span><span class="h">DIA</span><span class="h">FIM DE TARDE</span><span class="h">NOITE</span><span class="h">NOITE COM ABAJUR</span>
<div class="lbl"><b>HOJE · FILTRO</b><small>uma cor por cima de tudo</small></div><canvas data-m="f" data-t="dia"></canvas><canvas data-m="f" data-t="tarde"></canvas><canvas data-m="f" data-t="noite"></canvas><canvas data-m="f" data-t="abajur"></canvas>
<div class="lbl"><b>PROPOSTA · CAMADAS</b><small>tons, sombras e luz por material</small></div><canvas data-m="p" data-t="dia"></canvas><canvas data-m="p" data-t="tarde"></canvas><canvas data-m="p" data-t="noite"></canvas><canvas data-m="p" data-t="abajur"></canvas></div></div>

<h2>4 · O QUE JÁ ESTÁ DECIDIDO</h2><div class="card"><ul class="ok">
<li><b>Verde funcional próprio</b> para dinheiro e sucesso. Verde folha fica para vegetação.</li>
<li><b>Roxo funcional vivo</b> para produto e categorias. O roxo complementar suave fica para decoração.</li>
<li><b>Contorno dos personagens</b> em madeira escuro como base, mas cada parte segue o próprio material.</li>
<li><b>Pedra, terra e caminhos</b> em areia escuro; pedra fria em cinza escuro.</li>
<li><b>Peles:</b> 9 tons de base, com variações extras quando um personagem precisar.</li>
<li><b>Minijogos e ícones:</b> só aproximar da paleta, sem redesenhar agora.</li>
<li><b>Agrupamento:</b> só junta cores do mesmo material ou função. Cores parecidas de materiais diferentes ficam separadas.</li></ul></div>

<h2>5 · INVENTÁRIO POR FUNÇÃO E MATERIAL</h2>
<p class="lead">Cada linha é um grupo de cores quase iguais <b style="font-size:12px">do mesmo material ou função</b>, com a cor de hoje, a proposta, quantos usos tem e onde aparece. A interface foi mapeada pelo significado; o mundo, pelo material. Lista completa, cor por cor, em docs/paleta/inventario.csv.</p>
${roleHtml}
</div>
<script>
// cena de 40x24 px desenhada com a paleta; o modo "f" aplica o filtro de hoje, o modo "p" a proposta por camadas
const T={creme:['#FFF5DF','#F3E3BD','#D2B98C'],mad:['#B58A61','#7E5536','#4B3020'],ter:['#F49A70','#DD5D2D','#9F3C20'],fol:['#C3D65A','#88A51B','#526B0D'],mus:['#84917A','#3F4C3A','#263027'],ceu:['#9AD7FF','#41ADFB','#1676B9'],sol:['#FFD477','#F4AB2D','#C87516'],noi:['#46516F','#252D49','#151B30'],ros:['#F5C1C4','#D98596','#934E65']};
const W=40,H=24;
function scene(t,mode){ // devolve matriz de cores para a proposta (camadas) ou para o dia (base do filtro)
 const night=mode==='p'&&(t==='noite'||t==='abajur'),dusk=mode==='p'&&t==='tarde';
 const g=[];for(let y=0;y<H;y++){g.push([]);for(let x=0;x<W;x++)g[y].push(null);}
 const lampX=17,lampY=6;
 const ring=(x,y)=>{if(!(mode==='p'&&t==='abajur'))return 0;const d=Math.hypot((x-lampX)*.9,y-lampY);return d<6?3:d<10?2:d<14?1:0;};
 // tom de um material: k=0 topo/luz, 1 face, 2 sombra
 const tone=(m,k,x,y)=>{let lv=k;const r=ring(x,y);
  if(night){lv=Math.min(2,k+1);if(r>=2)lv=k;else if(r===1)lv=Math.min(2,k+ (k===0?1:0));}
  let c=T[m][lv];
  if(dusk&&k===0)c=mix(c,T.sol[0],.35);if(night&&r<2)c=(k===2?mix(T[m][2],T.noi[2],r===1?.3:.55):mix(c,T.noi[1],r===1?.18:.38));
  if(mode==='p'&&t==='abajur'&&r===3&&k<2)c=mix(c,T.sol[0],.3);
  return c;};
 // parede
 for(let y=0;y<12;y++)for(let x=0;x<W;x++)g[y][x]=tone('creme',y<1?2:(y%5===0?2:1),x,y);
 for(let x=0;x<W;x++)g[11][x]=tone('mad',2,x,11);
 // janela
 const sky=t==='dia'||mode==='f'?[T.ceu[0],T.ceu[1]]:t==='tarde'?[T.ter[0],T.ros[0]]:[T.noi[1],T.noi[0]];
 for(let y=2;y<9;y++)for(let x=3;x<12;x++){g[y][x]=(y<5?sky[1]:sky[0]);}
 if(night){g[3][5]=T.creme[0];g[4][9]=T.creme[0];}
 for(let x=2;x<13;x++){g[1][x]=tone('mad',1,x,1);g[9][x]=tone('mad',0,x,9);}for(let y=1;y<10;y++){g[y][2]=tone('mad',1,2,y);g[y][12]=tone('mad',1,12,y);g[y][7]=tone('mad',1,7,y);}
 // abajur de parede
 g[5][16]=g[5][17]=g[5][18]=T.sol[t==='abajur'?0:1];g[6][15]=g[6][16]=g[6][17]=g[6][18]=g[6][19]=T.sol[t==='abajur'?0:1];g[7][17]=tone('mad',2,17,7);g[8][17]=tone('mad',2,17,8);
 // piso
 for(let y=12;y<H;y++)for(let x=0;x<W;x++)g[y][x]=tone('mad',((y-12)%3===2)?2:(x+((y-12)/3|0)*7)%11===0?2:1,x,y);
 // sombra projetada da caixa
 const sl=dusk?7:3;for(let y=19;y<21;y++)for(let x=30;x<30+sl&&x<W;x++)if(mode==='p')g[y][x]=night?T.noi[2]:T.mad[2];
 for(let y=19;y<21;y++)for(let x=30;x<33;x++)if(mode==='f')g[y][x]=T.mad[2];
 // caixa
 for(let x=22;x<30;x++){g[13][x]=tone('mad',0,x,13);g[14][x]=tone('mad',0,x,14);}for(let y=15;y<21;y++)for(let x=22;x<30;x++)g[y][x]=tone('mad',(x===22||x===29||y===20)?2:1,x,y);for(let x=23;x<29;x++)g[17][x]=tone('mad',2,x,17);
 // vaso + planta
 for(let y=16;y<21;y++)for(let x=33;x<38;x++)g[y][x]=tone('ter',x===33?0:(x===37||y===20?2:1),x,y);
 const leaves=[[35,10],[34,11],[35,11],[36,11],[33,12],[34,12],[35,12],[36,12],[37,12],[33,13],[34,13],[35,13],[36,13],[37,13],[34,14],[35,14],[36,14],[35,15]];
 for(const [x,y] of leaves)g[y][x]=tone('fol',(x+y)%3===0?0:(x>=36||y>=14?2:1),x,y);for(const [x,y] of [[33,12],[37,13],[35,15],[33,13]])g[y][x]=night?T.mus[2]:T.mus[1];
 return g;}
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';}
document.querySelectorAll('canvas[data-m]').forEach(cv=>{const m=cv.dataset.m,t=cv.dataset.t,s=6;cv.width=W*s;cv.height=H*s;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const g=scene(t,m);for(let y=0;y<H;y++)for(let x=0;x<W;x++){c.fillStyle=g[y][x]||'#000';c.fillRect(x*s,y*s,s,s);}
 if(m==='f'){ // jeito de hoje: filtro multiplicado + véu com furo suave
  if(t==='tarde'){c.globalCompositeOperation='multiply';c.fillStyle='rgb(255,206,150)';c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over';}
  if(t==='noite'||t==='abajur'){const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const q=o.getContext('2d');q.fillStyle='rgba(14,18,56,.64)';q.fillRect(0,0,o.width,o.height);
   if(t==='abajur'){q.globalCompositeOperation='destination-out';const gr=q.createRadialGradient(17*s,6*s,0,17*s,6*s,14*s);gr.addColorStop(0,'rgba(0,0,0,.9)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,o.width,o.height);}
   c.drawImage(o,0,0);}}
 else if(t==='noite'||t==='abajur'){c.fillStyle='rgba(21,27,48,'+(t==='abajur'?.08:.15)+')';c.fillRect(0,0,cv.width,cv.height);}});
</script></body></html>`;
fs.writeFileSync(path.join(D,'index.html'),html);console.log('ok',html.length);
