// Etapa 2, ajuste de leitura: texto cinza ou verde no tom principal some no papel creme (contraste 2,3 a 2,6).
// Em fundo claro o texto desce para o tom escuro da mesma família (5,3 e 6,4). Em painel azul-noite fica como está.
const fs=require('fs'),path=require('path');const SRC=process.argv[2];
const DARK=/#hud2|tw-strip|top-company|wk-strip|cr-ace|world-label|#town \.ph-shop/;
let n=0;
for(const f of ['theme.css','play.css']){const p=path.join(SRC,f);let s=fs.readFileSync(p,'utf8');
 s=s.replace(/([^{}]+)\{([^{}]*)\}/g,(all,sel,d)=>{if(DARK.test(sel)||/background(?:-color)?:[^;]*(noite|navy|petrol)/.test(d))return all;
  const d2=d.replace(/(^|[;\s])color:var\(--p-(cinza|verde)-2\)/g,(m,a,fam)=>{n++;return a+'color:var(--p-'+fam+'-3)';});return sel+'{'+d2+'}';});
 fs.writeFileSync(p,s);}
console.log('textos escurecidos:',n);
