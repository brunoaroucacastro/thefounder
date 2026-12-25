// Cenário que abre direto na rua da cidade, num fim de semana de verdade (dá para terminar o dia e seguir jogando).
// Uso: node scripts/build-scenario-cidade.cjs (rode antes scripts/build-first-loop.cjs)
const fs=require('fs');
const version=(fs.readFileSync('scripts/build-first-loop.cjs','utf8').match(/Primeira-Aposta-(\d+\.\d+)\.html/)||[])[1];
const state=JSON.stringify(fs.readFileSync('scripts/cenarios/cidade.json','utf8')).replace(/<\//g,'<\\/');
let html=fs.readFileSync('dist/The-Founder-Primeira-Aposta-'+version+'.html','utf8');
const alvo='function dispatch0(action){';if(html.split(alvo).length!==2)throw Error('ponto de entrada não encontrado');
html=html.replace(alvo,()=>'addEventListener("load",()=>setTimeout(()=>{g=C.load('+state+');signature="";render();openTown();Town.debug.go("street");},300));'+alvo);
const out='dist/The-Founder-Cenario-Cidade-'+version+'.html';fs.writeFileSync(out,html);console.log('PASS:',out);
