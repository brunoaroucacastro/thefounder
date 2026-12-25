// Cenários que abrem direto na rua da cidade, num fim de semana de verdade (dá para terminar o dia e seguir jogando).
// Sai um arquivo com a câmera de cima e outro com o teste da câmera de perto (tecla C troca).
// Uso: node scripts/build-scenario-cidade.cjs (rode antes scripts/build-first-loop.cjs)
const fs=require('fs');
const version=(fs.readFileSync('scripts/build-first-loop.cjs','utf8').match(/Primeira-Aposta-(\d+\.\d+)\.html/)||[])[1];
const state=JSON.stringify(fs.readFileSync('scripts/cenarios/cidade.json','utf8')).replace(/<\//g,'<\\/');
const jogo=fs.readFileSync('dist/The-Founder-Primeira-Aposta-'+version+'.html','utf8');
const alvo='function dispatch0(action){';if(jogo.split(alvo).length!==2)throw Error('ponto de entrada não encontrado');
for(const [nome,antes,depois] of [['Cidade','',''],['Cidade-3a-Pessoa','globalThis.CIDADE3P=true;','Town.debug.state().perto3=true;']]){
 const html=jogo.replace(alvo,()=>antes+'addEventListener("load",()=>setTimeout(()=>{g=C.load('+state+');signature="";render();openTown();Town.debug.go("street");'+depois+'},300));'+alvo);
 const out='dist/The-Founder-Cenario-'+nome+'-'+version+'.html';fs.writeFileSync(out,html);console.log('PASS:',out);}
