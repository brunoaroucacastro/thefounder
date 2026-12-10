/* Momentos da venda (1.96): enquanto o produto vende, gente chega com um pedido e o jogador responde na hora.
   O principal treina a leitura do jogo: entender o que a pessoa quer e saber se o seu produto entrega. Regras puras. */
const SaleMoments=(()=>{
 const P_=typeof Progress!=='undefined'?Progress:require('./progress.js');
 const r2=v=>Math.round((v+Number.EPSILON)*100)/100,AX=P_.AXIS;
 // falas por atributo: as 3 primeiras são diretas, as do meio pedem interpretação e as últimas têm distração
 const LINES={
  quality:['Quero um bem acabado.','Pra mim, tem que ser caprichado.','Gosto de material bom.','É presente. Não posso passar vergonha.','Vai ficar à vista na minha mesa.','Reparo em cada detalhe.','Nem precisa durar anos, mas quero gostar de olhar.','Se parecer brinquedo, eu nem levo.'],
  durability:['O meu quebra sempre.','Precisa aguentar queda.','Quero um que dure anos.','Vai morar dentro da mochila.','Lá em casa tem três crianças.','Não quero voltar aqui ano que vem.','Pode ser feio. Só não pode morrer.','O último não passou do Carnaval.'],
  performance:['Precisa ser rápido.','Não pode travar.','Quero resposta na hora.','Um atraso me custa a partida.','Uso pra trabalho pesado.','Se engasgar no meio, eu perco o cliente.','Nem ligo pro visual. Ligo pro que ele faz.','Já testei dez. Todos me deixaram esperando.'],
  practicality:['Quero um fácil de usar.','Sem configuração, por favor.','É só ligar e usar?','Minha avó vai usar sozinha.','Não leio manual.','Se tiver que baixar aplicativo, desisto.','Tenho dois minutos entre uma coisa e outra.','O último era ótimo, mas eu nunca aprendi a usar.'],
  versatility:['Funciona em qualquer aparelho?','Uso no celular e no computador.','Preciso de um que sirva pra tudo.','Cada dia eu trabalho de um lugar.','Todo mundo em casa vai usar no seu.','Troco de celular todo ano.','Só quero carregar uma coisa na bolsa.','Comprei um que só servia na TV. Nunca mais.'],
  economy:['Quero o mais em conta.','Tenho pouco dinheiro.','Precisa caber no bolso.','Fim de mês, sabe como é.','Vou levar um pra cada funcionário.','Se quebrar, quebrou. Não quero gastar.','O bonito eu vejo na vitrine. Pago no simples.','Meu chefe só aprova se for barato.']};
 const WHO=['Tonho','Jana','Seu Nilo','Bete','Cauê','Dona Íris','Marcos','Lívia','Zeca','Rute','Otávio','Nara','Ivo','Cida','Breno','Dalva'];
 const DISTANT=['Loja Trem Bom','Bazar Estrela','Casa do Som','Papelaria Central','Lojinha da Rua 8'];
 const need=s=>(s.level||4)<=5?2:(s.level||4)<=7?3:4;
 const serves=(s,axis)=>(s.attributes?.[axis]||0)>=need(s);
 const launches=s=>s.marketingExp||0;
 const stat=s=>{const P=P_.ensure(s);return P.serve??={ok:0,bad:0,streak:0,best:0,n:0,last:null,lines:[]};};
 const speed=s=>Math.max(1,s.speed||1);
 const gap=(s,k)=>(80+P_.hash(k)*50)*(speed(s)>=4?2.2:speed(s)>=2?1.4:1);
 const avg=s=>{const R=s.reviews||[];return R.length>=3?R.reduce((n,r)=>n+r.stars,0)/R.length:null;};
 const boost=st=>1+Math.min(4,st)*.25;
 function make(s){const S=stat(s),n=S.n++,k=s.id+':mom:'+s.cycle+':'+n,h=t=>P_.hash(k+t),L=launches(s),kinds=['serve'];
  if(L>=2)kinds.push('lote');if(L>=3)kinds.push('defeito');if(L>=4)kinds.push('criador');if(P_.stage2(s)&&P_.nearestRival(s))kinds.push('rival');
  let kind=h('k')<.55||kinds.length===1||S.last&&S.last!=='serve'?'serve':kinds[1+Math.floor(h('k2')*(kinds.length-1))];
  if(kind==='defeito'&&(serves(s,'durability')&&serves(s,'quality')||s.sold<15))kind='serve';if(kind==='lote'&&s.stock<30)kind='serve';if(kind==='criador'&&s.stock<8)kind='serve';
  S.last=kind;const who=P_.pick(WHO,k+'w'),M={id:k,kind,who,born:s.clock,until:s.clock+37.5*speed(s)*(kind==='serve'?1:1.25)};
  if(kind==='serve'){const on=Object.keys(AX).filter(a=>serves(s,a)),off=Object.keys(AX).filter(a=>!serves(s,a)),pool=on.length&&(h('on')<.58||!off.length)?on:off,axis=pool[Math.floor(h('a')*pool.length)];
   const top=L<=1?3:L<=3?6:8,low=L>=6?2:0,list=LINES[axis].slice(low,top).filter(t=>!S.lines.includes(t)),text=list.length?list[Math.floor(h('t')*list.length)]:LINES[axis][Math.floor(h('t')*top)];
   S.lines=[...S.lines,text].slice(-14);const base=Math.max(1,Math.min(10,Math.round((s.batchSize||100)*.01)));
   return{...M,axis,text,qty:Math.max(1,Math.min(s.stock,Math.round(base*boost(S.streak))))};}
  if(kind==='lote'){const off=[.2,.25,.3,.35][Math.floor(h('o')*4)],qty=Math.max(10,Math.round(s.stock*(.15+h('q')*.2)/5)*5);return{...M,who:P_.pick(DISTANT,k+'l'),off,qty:Math.min(qty,s.stock),text:'Levo '+Math.min(qty,s.stock)+' de uma vez, com '+Math.round(off*100)+'% de desconto.'};}
  if(kind==='defeito'){const qty=3+Math.floor(h('q')*4);return{...M,qty,cost:r2(qty*(s.unitBook||0)+qty*22),text:'Somos '+qty+' com o mesmo defeito. E agora?'};}
  if(kind==='criador')return{...M,qty:3,text:'Me manda 3? Eu testo e falo a verdade no vídeo.'};
  const r=P_.nearestRival(s);return{...M,who:r.name,rival:r.id,text:'Promoção relâmpago: preço lá embaixo só esta semana!'};}
 // chamado a cada passo da venda
 function tick(s){if(!s.prog||!s.sales||s.phase!=='selling')return;const S=stat(s);
  if(s.moment){if(s.moment.done){if(s.clock>=s.moment.until)s.moment=null;}else if(s.clock>=s.moment.until||s.stock<1){if(s.moment.kind==='serve')S.streak=0;s.moment=null;s.momentAt=s.clock+gap(s,s.id+':g:'+S.n);}return;}
  if(s.momentAt==null||s.momentAt<(s.sales.windowStart||0)&&(s.sales.fadeWave||0)===0&&s.clock-(s.sales.windowStart||0)<5)s.momentAt=s.clock+35;if(s.momentAt-s.clock>400)s.momentAt=s.clock+60;
  if(s.clock<s.momentAt||s.stock<1)return;s.moment=make(s);}
 const OPTS={serve:[['sim','Serve, pode levar'],['nao','Esse não é pra você']],lote:[['sim','Fechado'],['nao','Manter o preço']],defeito:[['sim','Trocar tudo'],['nao','Pedir desculpas']],criador:[['sim','Mandar 3'],['nao','Agora não']],rival:[['sim','Cobrir: −10% no preço'],['nao','Segurar o preço']]};
 function answer(s,choice,{sale,publish}){const m=s.moment;if(!m||m.done)throw Error('Esse pedido já passou.');if(!OPTS[m.kind].some(o=>o[0]===choice))throw Error('Resposta inválida.');
  const S=stat(s),yes=choice==='sim',P=s.prog,out=(tone,text,o={})=>{s.moment={...m,done:true,tone,out:text,...o,until:s.clock+8*speed(s)};s.momentAt=s.clock+gap(s,s.id+':g:'+S.n);};
  if(m.kind==='serve'){const ok=serves(s,m.axis),nm=AX[m.axis].toLowerCase(),right=ok===yes;
   if(right){S.ok++;S.streak++;S.best=Math.max(S.best,S.streak);}else{S.bad++;S.streak=0;}
   const gift=right&&S.streak%3===0;if(gift)P.fans.bonus.m=Math.min(3,P.fans.bonus.m+1);const extra=gift?' Três acertos: ♥ +1 promotor na próxima campanha.':'';
   if(yes&&ok){const n=sale(s,Math.min(m.qty,s.stock),1,m.id);out('good','Queria '+nm+', e é o seu forte. Levou '+n+'.'+extra,{sold:n,gift});}
   else if(yes){P.fans.bonus.d=Math.min(3,P.fans.bonus.d+1);const c=Math.min(Math.max(0,s.cash),r2(m.qty*s.price*.3+15));s.cash=r2(s.cash-c);s.operatingCost=r2((s.operatingCost||0)+c);out('bad','Queria '+nm+'. Devolveu tudo e reclamou: ✕ +1 cancelamento na próxima campanha.',{cost:c});}
   else if(!ok)out('good','Queria '+nm+'. Você avisou, e a pessoa agradeceu.'+extra,{gift});
   else out('bad','Queria '+nm+', e o seu tem. Foi comprar em outro lugar.');return;}
  if(m.kind==='lote'){if(!yes){out('mid','Guardou '+m.qty+' para vender no preço cheio.');return;}const n=sale(s,Math.min(m.qty,s.stock),1-m.off,m.id);out('good','Vendeu '+n+' de uma vez.',{sold:n});return;}
  if(m.kind==='defeito'){if(yes){if(s.cash<m.cost)throw Error('Falta caixa para trocar.');s.cash=r2(s.cash-m.cost);s.operatingCost=r2((s.operatingCost||0)+m.cost);P.fans.bonus.m=Math.min(3,P.fans.bonus.m+1);out('good','Trocou, e eles contaram para todo mundo: ♥ +1 promotor na próxima campanha.',{cost:m.cost});}else{P.fans.bonus.d=Math.min(3,P.fans.bonus.d+1);out('bad','Reclamaram na internet: ✕ +1 cancelamento na próxima campanha.');}return;}
  if(m.kind==='criador'){if(!yes){out('mid','Ficou para outra vez.');return;}const c=s.stock===3?s.inventoryBook:r2(s.inventoryBook/s.stock*3);s.stock-=3;s.inventoryBook=r2(s.inventoryBook-c);s.operatingCost=r2((s.operatingCost||0)+c);const a=avg(s),good=a!=null?a>=3.3:Object.keys(AX).filter(x=>serves(s,x)).length>=1;
   P_.addFx(s,good?{id:'video',kind:'buff',icon:'🎥',name:'Vídeo elogiando',eff:'Conversão +12% em toda a empresa',src:m.who+' testou e gostou',mult:1.12,weeks:2,scope:'all'}:{id:'video',kind:'debuff',icon:'🎥',name:'Vídeo criticando',eff:'Conversão −8% em toda a empresa',src:m.who+' testou e não gostou',mult:.92,weeks:1,scope:'all'});out(good?'good':'bad',good?'O vídeo saiu elogiando: +12% de conversão por 2 semanas.':'O vídeo saiu criticando: −8% de conversão por 1 semana.');return;}
  if(yes){s.price=r2(s.price*.9);s.margin=(s.price-(s.inventoryBook/Math.max(1,s.stock)))/s.price*100;out('mid','Seu preço agora é R$ '+s.price.toFixed(2).replace('.',',')+'.');}
  else{P_.addFx(s,{id:'relampago',kind:'debuff',icon:'⚡',name:'Promoção da '+m.who,eff:'Conversão −12% em toda a empresa',src:'Você segurou o preço',mult:.88,weeks:1,scope:'all'});out('mid','Você não baixou. Parte do público foi na promoção: −12% até o fim da semana.');}}
 // resposta dos robôs de teste
 function bot(s,skill,rnd){const m=s.moment,hit={good:.92,average:.8,human:.72,novice:.5}[skill]??.72;if(m.kind==='serve')return(serves(s,m.axis)===(rnd()<hit))?'sim':'nao';if(m.kind==='lote')return s.stock>(s.batchSize||0)*.45||(s.sales?.fadeWave||0)>=1?'sim':'nao';if(m.kind==='defeito')return s.cash>m.cost+2500?'sim':'nao';if(m.kind==='criador')return(avg(s)??3)>=3.3||rnd()>hit?'sim':'nao';return rnd()<.4?'sim':'nao';}
 return{LINES,OPTS,need,serves,tick,answer,bot,boost,stat};
})();
if(typeof module!=='undefined')module.exports=SaleMoments;
