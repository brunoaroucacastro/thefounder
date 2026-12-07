// Etapa 2, cores com transparência em 8 dígitos (#RRGGBBAA): sombra e textura preta viram azul-noite, o resto segue o mapeamento.
const fs=require('fs'),path=require('path');const {TOK,lab}=require('./base.cjs');const SEM=require('./sem.cjs')(lab,TOK);
const SRC=process.argv[2];const log={};
for(const f of ['theme.css','play.css']){const p=path.join(SRC,f);let s=fs.readFileSync(p,'utf8');
 s=s.replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})(?![0-9a-fA-F\w-])/g,(m,rgb,a)=>{const t=SEM('#'+rgb.toLowerCase()).t;const k=m.slice(0,7).toLowerCase()+'→'+t.hex;log[k]=(log[k]||0)+1;return t.hex.toUpperCase()+a;});
 fs.writeFileSync(p,s);}
console.log(log);
