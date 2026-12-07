const fs=require('fs'),path=require('path');const D=process.argv[2];const o=JSON.parse(fs.readFileSync(path.join(D,'inventario.json'),'utf8'));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const sw=(h,big)=>'<i class="sw'+(big?' big':'')+'" style="background:'+h+'" title="'+h+'"></i>';
const fams={};o.tokens.forEach(t=>(fams[t.fam]=fams[t.fam]||[]).push(t));
const famRow=f=>'<div class="fam"><b>'+esc(f)+'</b><div>'+fams[f].map(t=>'<span>'+sw(t.hex,1)+'<small>'+t.tone+'<br>'+t.hex.toUpperCase()+'</small></span>').join('')+'</div></div>';
const MAIN=o.tokens.filter(t=>t.main).map(t=>t.fam).filter((v,i,a)=>a.indexOf(v)===i);
const COMP=['Azul-noite','Vermelho','Roxo','Cinza','Dourado','Rosa'],SKIN=['Pele clara','Pele média','Pele escura'];
const KEY=[
 ['#241d33','#151b30','Tinta: contorno de interface e texto forte','694 usos. Vira azul-noite escuro. Texto em papel usa azul-noite principal #252D49.'],
 ['#ffffff','#fff5df','Branco puro','631 usos. Vira creme claro (regra: nada de branco puro).'],
 ['#24273f','#252d49','Fundo da HUD, celular e painéis','Azul-noite fica, só ajustado: #1b1d31 → #151B30, #24273f → #252D49, #2f3352 → #46516F.'],
 ['#fff7ea','#fff5df','Papel e cartões','#fff7ea/#f6efdc → creme claro; linhas #eadbc4 → creme principal; #d9c4a3 → creme escuro.'],
 ['#f2a93b','#f4ab2d','Amarelo de ação (botão principal)','Quase igual. Sombra #c47d1f → #C87516.'],
 ['#c2453f','#d6534f','Vermelho de erro / prejuízo','Continua vermelho (não vira terracota).'],
 ['#7ccf9c','#c3d65a','Verde de dinheiro e sucesso','Muda bastante: sai o verde-menta, entra o verde folha (mais oliva). #2f8a5f → #526B0D.'],
 ['#6b4fd8','#9876b7','Roxo de produto e P&D','Muda bastante: o roxo vivo vira um roxo mais suave.'],
 ['#8b8fa6','#929c9d','Cinza apagado (texto secundário)','Fica mais neutro, menos arroxeado.'],
 ['#c98f5a','#b58a61','Madeira do quarto','#c98f5a → madeira claro, #8a5d3e → madeira principal, #5a3a28 → madeira escuro.'],
 ['#edbd97','#e8b991','Pele dos bonecos','Vai para a biblioteca de peles.']];
const keyHtml=KEY.map(k=>'<div class="key">'+sw(k[0],1)+'<em>→</em>'+sw(k[1],1)+'<div><b>'+esc(k[2])+'</b><span>'+esc(k[0])+' → '+esc(k[1].toUpperCase())+'</span><p>'+esc(k[3])+'</p></div></div>').join('');
const ORDER=['ui','uicity','worldui','icons','room','office','tech','sky','light','chars','build','ground','veg','street','water','mini','products','legacy','other'];
const roleHtml=ORDER.filter(r=>o.roles[r]).map(r=>{const R=o.roles[r];const top=R.list.slice(0,24);
 return '<section class="role"><h3>'+esc(R.name)+'</h3><p class="meta">'+R.uses.toLocaleString('pt-BR')+' usos · '+R.unique+' cores hoje · '+R.clusters+' grupos quase iguais → <b>'+R.tokens+' cores do sistema</b></p><div class="grid">'+
 top.map(c=>'<div class="row">'+sw(c.hex)+'<em>→</em>'+sw(c.to)+'<div><b>'+c.hex+' → '+c.to.toUpperCase()+'</b><span>'+esc(c.toName)+(c.why?' · '+esc(c.why):'')+'</span><small>'+c.n+' usos'+(c.members.length>1?' · '+c.members.length+' variações juntas':'')+' · '+esc(c.where.slice(0,2).join(', '))+'</small></div></div>').join('')+'</div>'+(R.list.length>24?'<p class="more">+ '+(R.list.length-24)+' grupos menores no inventario.csv</p>':'')+'</section>';}).join('');
const all=new Set();for(const r in o.roles)o.roles[r].list.forEach(c=>all.add(c.to));
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Founder · Sistema de cores</title>
<link rel="stylesheet" href="../../src/first-loop/pixel-font.css">
<style>@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@600;800&display=swap");
*{box-sizing:border-box;margin:0}body{background:#151B30;color:#FFF5DF;font:600 14px/1.45 Nunito,system-ui,sans-serif;padding:32px}
h1,h2,h3,b,.n,.tone{font-family:Oficina,monospace;font-weight:400;letter-spacing:.5px}
h1{font-size:30px}h2{font-size:20px;margin:36px 0 14px;color:#F4AB2D}h3{font-size:16px}
.wrap{max-width:1360px;margin:0 auto}.lead{color:#D5D9D8;max-width:900px;margin:10px 0 0}
.stats{display:flex;gap:16px;margin:22px 0}.stat{background:#252D49;padding:14px 18px;box-shadow:0 0 0 3px #46516F,5px 5px 0 rgba(0,0,0,.45)}.stat .n{display:block;font-size:30px;color:#FFD477}.stat small{color:#D5D9D8}
.layers{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.card{background:#252D49;padding:16px;box-shadow:0 0 0 3px #46516F,5px 5px 0 rgba(0,0,0,.45)}.card>p{color:#D5D9D8;margin:4px 0 12px;font-size:13px}
.fam{display:flex;gap:12px;align-items:center;margin:8px 0}.fam>b{width:120px;font-size:12px;flex:none}.fam>div{display:flex;gap:10px}.fam span{display:flex;gap:6px;align-items:center}.fam small{font-size:10px;color:#D5D9D8;line-height:1.2}
.sw{display:inline-block;width:22px;height:22px;flex:none;box-shadow:0 0 0 2px #151B30,0 0 0 4px #46516F}.sw.big{width:34px;height:34px}
.func{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center}.func b{font-size:12px}
.keys{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.key{display:flex;gap:10px;align-items:center;background:#252D49;padding:12px;box-shadow:0 0 0 3px #46516F}.key em,.row em{font-style:normal;color:#929C9D}.key b{display:block;font-size:13px}.key span{font-size:11px;color:#FFD477}.key p{font-size:12px;color:#D5D9D8;margin-top:3px}
.role{background:#252D49;padding:16px;margin:14px 0;box-shadow:0 0 0 3px #46516F}.meta{color:#D5D9D8;margin:4px 0 12px}.meta b{color:#FFD477;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 16px}.row{display:flex;gap:8px;align-items:center}.row b{display:block;font-size:11px}.row span{display:block;font-size:11px;color:#C3D65A}.row small{display:block;font-size:10px;color:#929C9D}.more{color:#929C9D;font-size:12px;margin-top:10px}
ol.ask{margin:8px 0 0 20px}ol.ask li{margin:8px 0}ol.ask b{font-size:13px;color:#FFD477}
</style></head><body><div class="wrap">
<h1>THE FOUNDER · SISTEMA DE CORES</h1>
<p class="lead">Inventário de todas as cores escritas no código do jogo, agrupadas pela função que cumprem, com a proposta de para onde cada uma vai no sistema novo. Nada foi trocado no jogo ainda.</p>
<div class="stats"><div class="stat"><span class="n">${o.total.toLocaleString('pt-BR')}</span><small>lugares com cor escrita</small></div><div class="stat"><span class="n">${o.unique.toLocaleString('pt-BR')}</span><small>cores diferentes hoje</small></div><div class="stat"><span class="n">${all.size}</span><small>cores do sistema na proposta</small></div><div class="stat"><span class="n">${o.rgba}</span><small>cores com transparência (luz e sombra), tratadas na etapa 6</small></div></div>

<h2>1 · O SISTEMA EM 4 CAMADAS</h2>
<div class="layers">
<div class="card"><h3>PALETA PRINCIPAL · 30 CORES</h3><p>A identidade do universo. Regra dominante.</p>${MAIN.map(famRow).join('')}</div>
<div><div class="card"><h3>COMPLEMENTARES</h3><p>Quando a principal não representa bem: interface escura, erro, categorias, metal, ouro, tecidos.</p>${COMP.map(famRow).join('')}</div>
<div class="card" style="margin-top:18px"><h3>PELES</h3><p>Biblioteca para personagens. Cabelo usa madeira, terracota e dourado.</p>${SKIN.map(famRow).join('')}</div></div>
<div class="card"><h3>FUNCIONAIS</h3><p>Cores com significado na interface. Nunca usadas como decoração.</p><div class="func">
${sw('#D6534F',1)}<b>VERMELHO · ERRO, PREJUÍZO, PERIGO</b>${sw('#F4AB2D',1)}<b>AMARELO · ATENÇÃO E AÇÃO</b>${sw('#88A51B',1)}<b>VERDE · SUCESSO, DINHEIRO, CONFIRMAÇÃO</b>${sw('#41ADFB',1)}<b>AZUL · INFORMAÇÃO</b>${sw('#9876B7',1)}<b>ROXO · PRODUTO E CATEGORIAS ESPECIAIS</b></div></div>
<div class="card"><h3>CONTORNOS E LUZ</h3><p>Contorno escolhido pelo material, nunca preto. Em áreas iluminadas, contorno seletivo ou nenhum.</p><div class="func">
${sw('#4B3020',1)}<b>MADEIRA ESCURO · MADEIRA E COISAS QUENTES</b>${sw('#263027',1)}<b>MUSGO ESCURO · VEGETAÇÃO</b>${sw('#151B30',1)}<b>AZUL-NOITE ESCURO · INTERFACE E TECNOLOGIA</b>${sw('#75613D',1)}<b>AREIA ESCURO · PEDRA, TERRA, CAMINHOS (PROPOSTA)</b></div>
<p style="margin-top:12px">Luz (etapa 6): noite = véu azul-noite; fim de tarde = véu terracota claro; abajur e interior = amarelo solar claro. As ${o.rgba} cores com transparência de hoje viram essas poucas camadas.</p></div>
</div>

<h2>2 · AS TROCAS QUE MAIS MUDAM A CARA DO JOGO</h2><div class="keys">${keyHtml}</div>

<h2>3 · O QUE PRECISO QUE VOCÊ DECIDA</h2><div class="card"><ol class="ask">
<li><b>Verde de dinheiro e sucesso.</b> O verde folha (#88A51B) é mais oliva que o verde-menta de hoje. Topa, ou quer um verde funcional próprio (complementar) só para dinheiro?</li>
<li><b>Roxo de produto.</b> O roxo principal (#9876B7) é bem mais suave que o roxo vivo de hoje (#6b4fd8). Topa a troca, ou o produto ganha um roxo mais vivo como funcional?</li>
<li><b>Contorno dos personagens.</b> Proponho madeira escuro (quente), não azul-noite.</li>
<li><b>Contorno de pedra, terra e caminhos.</b> Proponho areia escuro como quarto contorno.</li>
<li><b>Minijogos e ícones</b> (bilhar, garra, vôlei, cartas): proponho só aproximar para a paleta, sem redesenhar agora.</li></ol></div>

<h2>4 · INVENTÁRIO POR FUNÇÃO</h2>
<p class="lead">Cada linha é um grupo de cores quase iguais (diferença que o olho mal percebe), com a cor de hoje, a proposta, quantos usos tem e onde aparece. A interface foi mapeada pelo significado da cor; o mundo, pelo material. A lista completa, cor por cor e linha por linha, está em docs/paleta/inventario.csv.</p>
${roleHtml}
</div></body></html>`;
fs.writeFileSync(path.join(D,'index.html'),html);console.log('ok',html.length);
