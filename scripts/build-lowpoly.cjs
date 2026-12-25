// Empacota o quarto low poly. Precisa de "npm i three@0.188 esbuild" numa pasta fora do projeto:
//   node scripts/build-lowpoly.cjs <pasta com node_modules>
const fs=require('fs'),path=require('path'),dir=path.resolve(process.argv[2]||'.'),es=require(dir+'/node_modules/esbuild');
const r=es.buildSync({entryPoints:['src/lowpoly/quarto.js'],bundle:true,minify:true,write:false,format:'iife',loader:{'.webp':'dataurl'},nodePaths:[dir+'/node_modules'],legalComments:'none'});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
// sem WebGL o jogo continua com o quarto antigo
fs.writeFileSync('src/first-loop/lowpoly.js','/* gerado por scripts/build-lowpoly.cjs; three.js (MIT) */\ntry{if(typeof document!=="undefined"&&document.createElement("canvas").getContext("webgl2")){'+js+'}}catch(e){try{console.error(e);}catch(_){}}\n');
console.log('lowpoly.js: '+js.length+' bytes');
